import { createClient } from "@/lib/supabase/server";

export type FeaturedReview = {
  id: string;
  guest_id: string;
  rating: number;
  content: string;
  guest: {
    name: string | null;
    avatar_url: string | null;
  };
  listing: {
    id: string;
    name: string;
    region: string;
  };
};

const MIN_RATING = 4;
const CANDIDATE_MULTIPLIER = 5;

export async function getFeaturedReviews(limit = 3): Promise<FeaturedReview[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reviews")
    .select(
      `
      id, guest_id, rating, content,
      guest:profiles!inner (name, avatar_url),
      listing:listings!inner (id, name, region)
    `,
    )
    .gte("rating", MIN_RATING)
    .eq("listing.is_active", true)
    .order("rating", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit * CANDIDATE_MULTIPLIER);

  if (error) {
    console.error("getFeaturedReviews error:", error);
    return [];
  }

  return pickDiverse((data ?? []) as unknown as FeaturedReview[], limit);
}

function pickDiverse(candidates: FeaturedReview[], limit: number) {
  const picked: FeaturedReview[] = [];
  const guests = new Set<string>();
  const listings = new Set<string>();

  for (const review of candidates) {
    if (picked.length === limit) break;
    if (guests.has(review.guest_id) || listings.has(review.listing.id)) {
      continue;
    }
    picked.push(review);
    guests.add(review.guest_id);
    listings.add(review.listing.id);
  }

  // 겹치지 않는 후기만으로 부족하면 순서대로 채우기
  for (const review of candidates) {
    if (picked.length === limit) break;
    if (!picked.includes(review)) picked.push(review);
  }

  return picked;
}
