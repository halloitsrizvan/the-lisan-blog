import { z } from "zod";
import { db, auth } from "@/integrations/firebase/client";
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, orderBy } from "firebase/firestore";

const articleSchema = z.object({
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  excerpt: z.string().max(1000).default(""),
  content: z.string().default(""),
  cover_url: z.string().url().nullable().optional(),
  category: z.string().min(1).max(60).default("Essay"),
  language: z.enum(["en", "ml", "ar", "ur"]).default("en"),
  language_label: z.string().min(1).max(60).default("English"),
  author_name: z.string().max(200).default(""),
  author_image_url: z.string().url().nullable().optional(),
  reading_time: z.number().int().min(1).max(240).default(5),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  submitter_email: z.string().optional(),
  submitter_department: z.string().optional(),
  submitter_note: z.string().optional(),
});

function requireAuth() {
  if (!auth.currentUser) throw new Error("Unauthorized");
  return auth.currentUser.uid;
}

export const listArticlesAdmin = async () => {
  requireAuth();
  const q = query(collection(db, "articles"), orderBy("created_at", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...(doc.data() as any) }));
};

export const getArticleAdmin = async (data: { id: string }) => {
  requireAuth();
  const d = await getDoc(doc(db, "articles", data.id));
  if (!d.exists()) throw new Error("Article not found");
  return { id: d.id, ...(d.data() as any) };
};

export const createArticle = async (data: unknown) => {
  const userId = requireAuth();
  const validData = articleSchema.parse(data);
  const docRef = await addDoc(collection(db, "articles"), {
    ...validData,
    created_by: userId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  return { id: docRef.id, ...validData };
};

export const updateArticle = async ({ id, patch }: { id: string, patch: unknown }) => {
  requireAuth();
  const validPatch = articleSchema.partial().parse(patch);
  const ref = doc(db, "articles", id);
  await updateDoc(ref, {
    ...validPatch,
    updated_at: new Date().toISOString()
  });
  return { id, ...validPatch };
};

export const deleteArticle = async ({ id }: { id: string }) => {
  requireAuth();
  await deleteDoc(doc(db, "articles", id));
  return { ok: true };
};

function slugify(text: string) {
  const slug = text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
  return slug || 'submission';
}

export const submitPublicArticle = async (data: any) => {
  // Leave room for the separator and random suffix within the schema's 200-character limit.
  const baseSlug = slugify(data.title || 'submission').slice(0, 193);
  const uniqueSlug = `${baseSlug}-${Math.random().toString(36).substring(2, 8)}`;
  
  const articleData = {
    ...data,
    slug: uniqueSlug,
    published: false, // explicitly set to draft
  };
  
  const validData = articleSchema.parse(articleData);
  const docRef = await addDoc(collection(db, "articles"), {
    ...validData,
    created_by: "public_submission",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  return { id: docRef.id, ...validData };
};
