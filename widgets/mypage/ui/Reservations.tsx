import {
  ChevronRight,
  PenLine,
  ArrowRight,
  CalendarX,
  Heart,
  Images,
} from "lucide-react";
import Link from "next/link";
import type { BookingWithListing } from "@/entities/booking/model/types";
import Image from "next/image";
import { CancelBookingButton } from "@/features/manage-booking/ui/CancelBookingButton";
import { isCancellable } from "@/entities/booking/lib/isCancellable";
import { WishlistItem } from "@/entities/wishlist/model/types";
import { ReviewableBooking } from "@/entities/review/model/types";
import { formatPhone } from "@/shared/lib/phone";

interface ReservationsProps {
  bookings?: BookingWithListing[];
  recentWishlist?: WishlistItem | null;
  reviewableBooking?: ReviewableBooking | null;
  hostPhones?: Record<string, string>;
}

function formatStayPeriod(checkIn: string, checkOut: string) {
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  return `${inDate.getFullYear()}.${inDate.getMonth() + 1}.${inDate.getDate()} - ${outDate.getMonth() + 1}.${outDate.getDate()} 다녀옴`;
}

const WEEKDAY_KOR = ["일", "월", "화", "수", "목", "금", "토"];

function formatDateWithWeekday(dateStr: string) {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}. ${date.getDate()} (${WEEKDAY_KOR[date.getDay()]})`;
}

function getDDay(checkInStr: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkIn = new Date(checkInStr);
  const diffDays = Math.ceil(
    (checkIn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDays === 0) return "D-DAY";
  if (diffDays < 0) return "진행됨";
  return `D-${diffDays}`;
}

export function Reservations({
  bookings = [],
  recentWishlist = null,
  reviewableBooking = null,
  hostPhones = {},
}: ReservationsProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = bookings
    .filter((b) => new Date(b.check_out) >= today)
    .sort(
      (a, b) => new Date(a.check_in).getTime() - new Date(b.check_in).getTime(),
    )[0];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-brand-950 md:text-4xl">
              나의 예약 상태
            </h2>
            <p className="text-brand-600">
              다가오는 휴식을 미리 확인하고 준비하세요.
            </p>
          </div>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-brand-900 transition-opacity hover:opacity-70"
          >
            <Link
              href="/mypage/bookings"
              className="flex items-center gap-1 text-sm font-semibold text-brand-900 transition-opacity hover:opacity-70"
            >
              전체보기 <ChevronRight size={16} />
            </Link>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="premium-card-outer lg:col-span-8">
            <div className="premium-card-inner flex h-full flex-col gap-2 p-2 md:flex-row">
              {upcoming ? (
                <>
                  <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] bg-brand-100 md:aspect-auto md:w-1/2">
                    {upcoming.listing.images[0] ? (
                      <Image
                        src={upcoming.listing.images[0]}
                        alt={upcoming.listing.name}
                        fill
                        sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-brand-400">
                        <Images size={36} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-brand-950/80 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold tracking-widest text-brand-900 uppercase shadow-lg">
                        {getDDay(upcoming.check_in)}
                      </span>
                    </div>
                    <div className="absolute right-5 bottom-5 left-5 text-white">
                      <div className="mb-1 text-xs font-medium text-white/80">
                        {upcoming.listing.region}
                      </div>
                      <h3 className="text-2xl leading-tight font-bold">
                        {upcoming.listing.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex w-full flex-col justify-between rounded-[1.5rem] bg-brand-50 p-6 md:w-1/2">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span className="rounded-md bg-brand-200/50 px-3 py-1 text-xs font-semibold text-brand-800">
                          예약 확정
                        </span>
                        <span className="font-satoshi text-sm font-medium text-brand-500">
                          No. {upcoming.id.slice(0, 8).toUpperCase()}
                        </span>
                      </div>

                      <div className="mb-8 grid grid-cols-2 gap-4">
                        <div>
                          <p className="mb-1 text-xs font-medium text-brand-400">
                            체크인
                          </p>
                          <p className="font-satoshi text-lg font-bold text-brand-900">
                            {formatDateWithWeekday(upcoming.check_in)}
                          </p>
                          <p className="text-sm text-brand-600">15:00 이후</p>
                        </div>
                        <div>
                          <p className="mb-1 text-xs font-medium text-brand-400">
                            체크아웃
                          </p>
                          <p className="font-satoshi text-lg font-bold text-brand-900">
                            {formatDateWithWeekday(upcoming.check_out)}
                          </p>
                          <p className="text-sm text-brand-600">11:00 이전</p>
                        </div>
                      </div>

                      {upcoming.listing.host_name && (
                        <div className="border-t border-brand-200 pt-6">
                          <p className="mb-0.5 text-xs text-brand-500">
                            호스트
                          </p>
                          <p className="text-sm font-bold text-brand-900">
                            {upcoming.listing.host_name} 님
                          </p>
                          {hostPhones[upcoming.listing_id] && (
                            <a className="mt-1 inline-block text-sm text-brand-600">
                              {formatPhone(hostPhones[upcoming.listing_id])}
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex gap-3">
                      <Link
                        href={`/listings/${upcoming.listing_id}`}
                        className="flex-1 rounded-xl bg-brand-900 py-3 text-center text-sm font-bold text-white shadow-lg shadow-brand-900/10 transition-all hover:bg-brand-800 active:scale-[0.98]"
                      >
                        상세 보기
                      </Link>
                      {isCancellable(upcoming.check_in) && (
                        <CancelBookingButton
                          bookingId={upcoming.id}
                          hostId={upcoming.listing.host_id}
                          listingId={upcoming.listing_id}
                          listingName={upcoming.listing.name}
                          className="flex-1 rounded-xl border border-brand-200 bg-white py-3 text-sm font-bold text-brand-900 transition-all hover:bg-brand-50 active:scale-[0.98]"
                        />
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex w-full flex-col items-center justify-center gap-3 rounded-[1.5rem] py-16 text-center">
                  <CalendarX size={32} className="text-brand-300" />
                  <p className="text-sm font-semibold text-brand-700">
                    예정된 예약이 없어요
                  </p>
                  <Link
                    href="/listings"
                    className="mt-2 rounded-lg bg-brand-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-800"
                  >
                    숙소 둘러보기
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="premium-card-outer flex-1">
              {reviewableBooking ? (
                <Link
                  href={`/reviews/write/${reviewableBooking.id}`}
                  className="premium-card-inner group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden bg-white p-6 transition-colors hover:bg-brand-50"
                >
                  <PenLine
                    size={120}
                    className="absolute -top-5 -right-5 text-brand-900 opacity-5 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div>
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-md bg-brand-100 px-2.5 py-1 text-[10px] font-bold text-brand-600">
                      리뷰 대기
                    </div>
                    <h3 className="mb-2 truncate text-lg font-bold text-brand-900">
                      {reviewableBooking.listing.name}
                    </h3>
                    <p className="text-sm text-brand-500">
                      {formatStayPeriod(
                        reviewableBooking.check_in,
                        reviewableBooking.check_out,
                      )}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between text-sm font-semibold text-brand-900">
                    리뷰 작성하기
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 transition-colors group-hover:bg-brand-200">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="premium-card-inner flex h-full flex-col items-center justify-center gap-2 bg-white p-6 text-center">
                  <PenLine size={22} className="text-brand-300" />
                  <p className="text-xs text-brand-400">작성할 리뷰가 없어요</p>
                </div>
              )}
            </div>

            <div className="premium-card-outer flex-1">
              {recentWishlist ? (
                <Link
                  href={`/listings/${recentWishlist.listing_id}`}
                  className="premium-card-inner group flex h-full cursor-pointer gap-2 bg-white p-2"
                >
                  <div className="relative w-1/3 overflow-hidden rounded-xl bg-brand-100">
                    {recentWishlist.listing.images[0] ? (
                      <Image
                        src={recentWishlist.listing.images[0]}
                        alt={recentWishlist.listing.name}
                        fill
                        sizes="(min-width: 1024px) 160px, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-brand-400">
                        <Images size={22} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/10" />
                  </div>
                  <div className="flex w-2/3 flex-col justify-center p-3">
                    <div className="mb-1 text-[10px] font-bold text-brand-400 uppercase">
                      최근 저장한 숙소
                    </div>
                    <h4 className="mb-1 truncate text-sm font-bold text-brand-900">
                      {recentWishlist.listing.name}
                    </h4>
                    <p className="font-satoshi text-sm font-medium text-brand-600">
                      ₩{recentWishlist.listing.price_per_night.toLocaleString()}{" "}
                      / 1박
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="premium-card-inner flex h-full flex-col items-center justify-center gap-2 bg-white p-6 text-center">
                  <Heart size={22} className="text-brand-300" />
                  <p className="text-xs text-brand-400">
                    아직 저장한 숙소가 없어요
                  </p>
                  <Link
                    href="/listings"
                    className="mt-1 text-xs font-semibold text-brand-900 underline underline-offset-4"
                  >
                    숙소 둘러보기
                  </Link>
                </div>
              )}
            </div>
            {recentWishlist && (
              <Link
                href="/mypage/wishlists"
                className="text-center text-xs font-semibold text-brand-500 underline underline-offset-4 transition-colors hover:text-brand-900"
              >
                저장한 숙소 모두 보기
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
