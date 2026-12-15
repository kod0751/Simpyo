import Link from "next/link";
import Image from "next/image";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { getFeaturedReviews } from "@/entities/review/api/getFeaturedReviews";
import { maskName } from "@/shared/lib/name";

const REVEAL_DELAYS = ["delay-100", "delay-200", "delay-300"];

export async function ReviewSection() {
  const reviews = await getFeaturedReviews();

  // 보여줄 후기가 없으면 섹션 자체를 숨긴다
  if (reviews.length === 0) return null;

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-brand-900 py-32 text-white"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #E4E2DA 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal active mb-16 items-end justify-between md:flex">
          <div className="max-w-2xl">
            <h2 className="mb-4 text-4xl leading-[1.2] font-bold break-keep md:text-5xl">
              쉼터를 경험한
              <br />
              여행자들의 이야기
            </h2>
            <p className="text-lg break-keep text-brand-300">
              가족 여행부터 혼자만의 힐링 여행까지. 실제 이용 고객들이 남긴
              생생한 후기를 확인하세요.
            </p>
          </div>
          <div className="mt-8 flex gap-3 md:mt-0">
            <button
              type="button"
              aria-label="이전 후기"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-all hover:bg-white/10 active:scale-95"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="다음 후기"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-900 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => {
            // 메인 화면은 누구나 보므로 이름은 성만 보여준다
            const guestName = review.guest.name
              ? maskName(review.guest.name)
              : "게스트";

            return (
              <Link
                key={review.id}
                href={`/listings/${review.listing.id}`}
                className={`reveal ${REVEAL_DELAYS[index % REVEAL_DELAYS.length]} active flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-colors hover:bg-white/10`}
              >
                <div
                  className="mb-6 flex gap-1"
                  aria-label={`5점 만점에 ${review.rating}점`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < review.rating
                          ? "fill-accent-500 text-accent-500"
                          : "text-white/20"
                      }
                    />
                  ))}
                </div>
                <p className="mb-8 line-clamp-5 flex-1 text-lg leading-relaxed break-keep text-brand-50">
                  &ldquo;{review.content}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  {review.guest.avatar_url ? (
                    <Image
                      src={review.guest.avatar_url}
                      alt={guestName}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-full border border-white/20 object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 font-bold text-brand-50">
                      {guestName.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-bold">{guestName}</div>
                    <div className="mt-0.5 truncate text-sm text-brand-400">
                      {review.listing.region} · {review.listing.name}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
