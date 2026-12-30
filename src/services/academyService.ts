import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { BOOTSTRAPPED_ADMIN_EMAILS, db, handleFirestoreError, OperationType } from '../firebase';
import { DEFAULT_ACADEMY_CONTENT } from '../data/defaultContent';
import type {
  AcademyContent,
  ContactConfig,
  CourseItem,
  EnquiryPayload,
  EnquiryRecord,
  EnquiryStatus,
  EventItem,
  FounderProfile,
  GalleryItem,
  OlympiadConfig,
  TeacherProfile,
} from '../types/academy';
import { sanitizeSlug } from '../utils/validation';

function sortByOrder<T extends { sortOrder: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function fetchAcademyContent(): Promise<AcademyContent> {
  const result: AcademyContent = {
    courses: DEFAULT_ACADEMY_CONTENT.courses,
    teachers: DEFAULT_ACADEMY_CONTENT.teachers,
    founders: DEFAULT_ACADEMY_CONTENT.founders,
    events: DEFAULT_ACADEMY_CONTENT.events,
    gallery: DEFAULT_ACADEMY_CONTENT.gallery,
    olympiad: DEFAULT_ACADEMY_CONTENT.olympiad,
    contact: DEFAULT_ACADEMY_CONTENT.contact,
  };

  try {
    const [
      coursesSnap,
      teachersSnap,
      foundersSnap,
      eventsSnap,
      gallerySnap,
      olympiadSnap,
      contactSnap,
    ] = await Promise.all([
      getDocs(query(collection(db, 'courses'), limit(20))),
      getDocs(query(collection(db, 'teachers'), limit(20))),
      getDocs(query(collection(db, 'founders'), limit(20))),
      getDocs(query(collection(db, 'events'), limit(30))),
      getDocs(query(collection(db, 'gallery'), limit(50))),
      getDoc(doc(db, 'olympiadConfig', 'main')),
      getDoc(doc(db, 'contactConfig', 'main')),
    ]);

    if (!coursesSnap.empty) {
      result.courses = sortByOrder(
        coursesSnap.docs.map((d) => ({ ...(d.data() as Omit<CourseItem, 'id'>), id: d.id }))
      );
    }
    if (!teachersSnap.empty) {
      result.teachers = sortByOrder(
        teachersSnap.docs.map((d) => {
          const remote = { ...(d.data() as Omit<TeacherProfile, 'id'>), id: d.id };
          const fallback = DEFAULT_ACADEMY_CONTENT.teachers.find((t) => t.id === d.id);
          return {
            ...remote,
            photoUrl: remote.photoUrl?.trim() ? remote.photoUrl : (fallback?.photoUrl ?? ''),
            bio: remote.bio?.trim() ? remote.bio : (fallback?.bio ?? ''),
          };
        })
      );
    }
    if (!foundersSnap.empty) {
      result.founders = sortByOrder(
        foundersSnap.docs.map((d) => {
          const remote = { ...(d.data() as Omit<FounderProfile, 'id'>), id: d.id };
          const fallback = DEFAULT_ACADEMY_CONTENT.founders.find((f) => f.id === d.id);
          return {
            ...remote,
            photoUrl: remote.photoUrl?.trim() ? remote.photoUrl : (fallback?.photoUrl ?? ''),
            bio: remote.bio?.trim() ? remote.bio : (fallback?.bio ?? ''),
          };
        })
      );
    }
    if (!eventsSnap.empty) {
      result.events = sortByOrder(
        eventsSnap.docs.map((d) => ({ ...(d.data() as Omit<EventItem, 'id'>), id: d.id }))
      );
    }
    if (!gallerySnap.empty) {
      result.gallery = sortByOrder(
        gallerySnap.docs.map((d) => ({ ...(d.data() as Omit<GalleryItem, 'id'>), id: d.id }))
      );
    }
    if (olympiadSnap.exists()) {
      result.olympiad = olympiadSnap.data() as OlympiadConfig;
    }
    if (contactSnap.exists()) {
      result.contact = contactSnap.data() as ContactConfig;
    }
  } catch (error) {
    // Public fallback gracefully logs and keeps verified default content readable if rules/network fail
    console.warn('Unable to load remote academy content; displaying default verified data.', error);
  }

  return result;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<string> {
  const id = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `enquiries/${id}`;
  try {
    await setDoc(doc(db, 'enquiries', id), {
      enquiryType: payload.enquiryType,
      name: payload.name.trim().slice(0, 120),
      contact: payload.contact.trim().slice(0, 140),
      course: payload.course.trim().slice(0, 120),
      message: payload.message.trim().slice(0, 2000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function checkIsAdminUser(uid: string, email: string | null | undefined, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified || !email) return false;
  const normalized = email.trim().toLowerCase();
  if ((BOOTSTRAPPED_ADMIN_EMAILS as readonly string[]).includes(normalized)) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function publishDefaultContentToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    DEFAULT_ACADEMY_CONTENT.courses.forEach((c) => {
      batch.set(doc(db, 'courses', c.id), {
        slug: c.slug,
        name: c.name,
        shortDescription: c.shortDescription,
        description: c.description,
        duration: c.duration,
        feeAmount: c.feeAmount,
        feeBasis: c.feeBasis,
        teacherName: c.teacherName,
        teacherSlug: c.teacherSlug,
        topics: c.topics,
        audience: c.audience,
        learningApproach: c.learningApproach,
        imageUrl: c.imageUrl,
        imageCaption: c.imageCaption ?? '',
        sortOrder: c.sortOrder,
        updatedAt: serverTimestamp(),
      });
    });
    DEFAULT_ACADEMY_CONTENT.teachers.forEach((t) => {
      batch.set(doc(db, 'teachers', t.id), {
        slug: t.slug,
        name: t.name,
        teachingAreas: t.teachingAreas,
        summary: t.summary,
        bio: t.bio,
        photoUrl: t.photoUrl,
        sortOrder: t.sortOrder,
        updatedAt: serverTimestamp(),
      });
    });
    DEFAULT_ACADEMY_CONTENT.founders.forEach((f) => {
      batch.set(doc(db, 'founders', f.id), {
        name: f.name,
        role: f.role,
        bio: f.bio,
        photoUrl: f.photoUrl,
        sortOrder: f.sortOrder,
        updatedAt: serverTimestamp(),
      });
    });
    DEFAULT_ACADEMY_CONTENT.events.forEach((e) => {
      batch.set(doc(db, 'events', e.id), {
        slug: e.slug,
        title: e.title,
        location: e.location,
        dateLabel: e.dateLabel,
        summary: e.summary,
        description: e.description,
        collaborators: e.collaborators,
        imageUrl: e.imageUrl,
        imageStatusNote: e.imageStatusNote,
        sortOrder: e.sortOrder,
        updatedAt: serverTimestamp(),
      });
    });
    DEFAULT_ACADEMY_CONTENT.gallery.forEach((g) => {
      batch.set(doc(db, 'gallery', g.id), {
        title: g.title,
        category: g.category,
        caption: g.caption,
        imageUrl: g.imageUrl,
        isIllustrative: g.isIllustrative,
        sortOrder: g.sortOrder,
        updatedAt: serverTimestamp(),
      });
    });
    batch.set(doc(db, 'olympiadConfig', 'main'), {
      ...DEFAULT_ACADEMY_CONTENT.olympiad,
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'contactConfig', 'main'), {
      ...DEFAULT_ACADEMY_CONTENT.contact,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}

export async function saveCourse(course: CourseItem): Promise<void> {
  const id = sanitizeSlug(course.id || course.slug || course.name) || `course-${Date.now()}`;
  const path = `courses/${id}`;
  try {
    await setDoc(doc(db, 'courses', id), {
      slug: sanitizeSlug(course.slug || id),
      name: course.name.trim().slice(0, 120),
      shortDescription: course.shortDescription.trim().slice(0, 400),
      description: course.description.trim().slice(0, 2000),
      duration: course.duration.trim().slice(0, 80),
      feeAmount: course.feeAmount.trim().slice(0, 60),
      feeBasis: course.feeBasis,
      teacherName: course.teacherName.trim().slice(0, 100),
      teacherSlug: sanitizeSlug(course.teacherSlug || course.teacherName),
      topics: course.topics.map((t) => t.trim()).filter(Boolean).slice(0, 25),
      audience: course.audience.trim().slice(0, 500),
      learningApproach: course.learningApproach.trim().slice(0, 600),
      imageUrl: course.imageUrl.trim().slice(0, 500),
      imageCaption: (course.imageCaption || '').trim().slice(0, 200),
      sortOrder: Number(course.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveTeacher(teacher: TeacherProfile): Promise<void> {
  const id = sanitizeSlug(teacher.id || teacher.slug || teacher.name) || `teacher-${Date.now()}`;
  const path = `teachers/${id}`;
  try {
    await setDoc(doc(db, 'teachers', id), {
      slug: sanitizeSlug(teacher.slug || id),
      name: teacher.name.trim().slice(0, 120),
      teachingAreas: teacher.teachingAreas.map((t) => t.trim()).filter(Boolean).slice(0, 10),
      summary: teacher.summary.trim().slice(0, 1000),
      bio: teacher.bio.trim().slice(0, 1500),
      photoUrl: teacher.photoUrl.trim().slice(0, 500),
      sortOrder: Number(teacher.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveFounder(founder: FounderProfile): Promise<void> {
  const id = sanitizeSlug(founder.id || founder.name) || `founder-${Date.now()}`;
  const path = `founders/${id}`;
  try {
    await setDoc(doc(db, 'founders', id), {
      name: founder.name.trim().slice(0, 120),
      role: founder.role.trim().slice(0, 120),
      bio: founder.bio.trim().slice(0, 1000),
      photoUrl: founder.photoUrl.trim().slice(0, 500),
      sortOrder: Number(founder.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveEvent(eventItem: EventItem): Promise<void> {
  const id = sanitizeSlug(eventItem.id || eventItem.slug || eventItem.title) || `event-${Date.now()}`;
  const path = `events/${id}`;
  try {
    await setDoc(doc(db, 'events', id), {
      slug: sanitizeSlug(eventItem.slug || id),
      title: eventItem.title.trim().slice(0, 200),
      location: eventItem.location.trim().slice(0, 160),
      dateLabel: eventItem.dateLabel.trim().slice(0, 100),
      summary: eventItem.summary.trim().slice(0, 400),
      description: eventItem.description.trim().slice(0, 3000),
      collaborators: eventItem.collaborators.map((c) => c.trim()).filter(Boolean).slice(0, 10),
      imageUrl: eventItem.imageUrl.trim().slice(0, 500),
      imageStatusNote: eventItem.imageStatusNote.trim().slice(0, 240),
      sortOrder: Number(eventItem.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveGalleryItem(item: GalleryItem): Promise<void> {
  const id = sanitizeSlug(item.id || item.title) || `gallery-${Date.now()}`;
  const path = `gallery/${id}`;
  try {
    await setDoc(doc(db, 'gallery', id), {
      title: item.title.trim().slice(0, 140),
      category: item.category,
      caption: item.caption.trim().slice(0, 400),
      imageUrl: item.imageUrl.trim().slice(0, 500),
      isIllustrative: Boolean(item.isIllustrative),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveOlympiadConfig(config: OlympiadConfig): Promise<void> {
  const path = 'olympiadConfig/main';
  try {
    await setDoc(doc(db, 'olympiadConfig', 'main'), {
      eventName: config.eventName.trim().slice(0, 160),
      subtitle: config.subtitle.trim().slice(0, 240),
      intro: config.intro.trim().slice(0, 1200),
      individualFee: config.individualFee.trim().slice(0, 100),
      teamFee: config.teamFee.trim().slice(0, 200),
      registrationUrl: config.registrationUrl.trim().slice(0, 500),
      ambassadorUrl: config.ambassadorUrl.trim().slice(0, 500),
      clubPartnerUrl: config.clubPartnerUrl.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveContactConfig(config: ContactConfig): Promise<void> {
  const path = 'contactConfig/main';
  try {
    await setDoc(doc(db, 'contactConfig', 'main'), {
      whatsappDisplay: config.whatsappDisplay.trim().slice(0, 40),
      whatsappNumber: config.whatsappNumber.replace(/\D/g, '').slice(0, 20),
      email: config.email.trim().slice(0, 120),
      officeAddress: config.officeAddress.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchEnquiries(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : undefined;
      return {
        id: d.id,
        enquiryType: data.enquiryType,
        name: data.name,
        contact: data.contact,
        course: data.course,
        message: data.message,
        status: data.status,
        createdAt: ts,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
