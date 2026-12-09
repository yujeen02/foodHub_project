"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RestaurantLocationMap from "./RestaurantLocationMap";

export default function RestaurantDetailPage({ id }) {
  const [state, setState] = useState({ loading: true, food: null, foods: [], error: "" });
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([fetch(`/api/foods/${encodeURIComponent(id)}`, { signal: controller.signal }), fetch("/api/foods", { signal: controller.signal })])
      .then(async ([detail, list]) => { if (!detail.ok) throw new Error(detail.status === 404 ? "존재하지 않는 맛집이에요." : "맛집 정보를 불러오지 못했어요."); if (!list.ok) throw new Error("맛집 목록을 불러오지 못했어요."); return [await detail.json(), await list.json()]; })
      .then(([food, foods]) => setState({ loading: false, food, foods, error: "" }))
      .catch((error) => { if (error.name !== "AbortError") setState({ loading: false, food: null, foods: [], error: error.message || "맛집 정보를 불러오지 못했어요." }); });
    return () => controller.abort();
  }, [id]);
  if (state.loading) return <p className="px-5 py-[70px] text-center text-[#667971]">맛집을 불러오는 중이에요.</p>;
  if (state.error) return <p className="px-5 py-[70px] text-center text-[#667971]" role="alert">{state.error} <Link href="/">목록으로</Link></p>;
  const { food, foods } = state;
  return <section className="mx-auto max-w-[1200px] px-7 py-16 pb-[90px] max-sm:px-[18px] max-sm:py-12"><Link className="text-sm text-sage" href="/">← 맛집 목록으로</Link><div className="mt-6 grid grid-cols-[2fr_1fr] gap-7 max-[850px]:grid-cols-1"><div><div className="grid grid-cols-2 gap-2"><img className="h-80 w-full rounded-[10px] object-cover max-[850px]:h-[250px] max-sm:h-[180px]" src={food.subImage1 || food.image} alt={`${food.resName} 사진 1`} /><img className="h-80 w-full rounded-[10px] object-cover max-[850px]:h-[250px] max-sm:h-[180px]" src={food.subImage2 || food.image} alt={`${food.resName} 사진 2`} /></div><div className="mt-5 rounded-xl border border-[#e6ebe5] bg-white p-7"><p className="text-[11px] font-bold tracking-[.18em] text-sage">{food.category || "FOODHUB"}</p><h1 className="my-2 text-[30px] font-bold tracking-[-1px]">{food.resName}</h1><p className="font-bold text-[#b47922]">★ {food.rating} / 5</p><dl className="mt-7 grid grid-cols-[90px_1fr] gap-[18px] leading-relaxed"><dt className="text-[#819087]">대표 메뉴</dt><dd className="m-0">{food.foodName} · {Number(food.price).toLocaleString("ko-KR")}원</dd><dt className="text-[#819087]">주소</dt><dd className="m-0">{food.address}</dd><dt className="text-[#819087]">한 줄 후기</dt><dd className="m-0 whitespace-pre-wrap">{food.comment}</dd></dl></div></div><aside><div className="rounded-xl border border-[#e6ebe5] bg-white p-7"><h2 className="mb-[18px] text-lg font-bold">위치</h2><RestaurantLocationMap food={food} /><p className="text-sm leading-relaxed text-[#6f7d74]">{food.address}</p></div><div className="mt-5 rounded-xl border border-[#e6ebe5] bg-white p-7"><h2 className="mb-[18px] text-lg font-bold">다른 맛집도 둘러보세요</h2><ul className="m-0 list-none p-0">{foods.filter((item) => item.id !== food.id).slice(0, 5).map((item) => <li className="border-t border-[#edf0eb] py-3.5 text-sm" key={item.id}><Link href={`/detail/${item.id}`}>{item.resName} →</Link></li>)}</ul></div></aside></div></section>;
}
