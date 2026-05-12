import Link from "next/link";
import { db } from "@/app/lib/db/database";
import { cart } from "@/supabase/migrations/schema";
import { getUserIdFromCookie } from "@/app/lib/getUserId";
import { eq } from "drizzle-orm";

export default async function SuccessPage() {
  const userId = await getUserIdFromCookie();

  if (userId) {
    await db.delete(cart).where(eq(cart.userId, userId));
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">
        Payment Successful 🎉
      </h1>

      <p className="text-gray-600">
        Thank you for your purchase.
      </p>

      <Link
        href="/public/category"
        className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-80 transition"
      >
        Go Back To Shop
      </Link>
    </div>
  );
}