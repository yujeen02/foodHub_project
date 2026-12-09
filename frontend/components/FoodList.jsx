"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FoodList({ name }) {
  const [state, setState] = useState({ loading: true, foods: [], error: "" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true, foods: [], error: "" });
    fetch(`/api/foods${name ? `?name=${encodeURIComponent(name)}` : ""}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error(); return response.json(); })
      .then((foods) => setState({ loading: false, foods, error: "" }))
      .catch((error) => { if (error.name !== "AbortError") setState({ loading: false, foods: [], error: "맛집 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요." }); });
    return () => controller.abort();
  }, [name]);

  return <>
    <section className="bg-forest px-5 py-[72px] pb-[78px] text-center text-white max-sm:py-[58px]"><p className="text-[11px] font-bold tracking-[.18em] text-[#87b3a2]">GOOD FOOD, GOOD DAY</p><h1 className="my-4 text-[clamp(27px,4vw,42px)] font-bold tracking-[-1.5px]">오늘은 어떤 맛집을 찾고 있나요?</h1><p className="text-[#c4d6ce]">나만의 맛있는 순간을 발견해 보세요.</p>
      <form className="mx-auto mt-[30px] flex max-w-[470px] rounded-[10px] bg-white p-1" action="/" method="get"><label className="sr-only" htmlFor="name">식당명</label><input className="min-w-0 flex-1 border-0 p-3 text-ink outline-0" id="name" name="name" defaultValue={name} placeholder="식당 이름을 검색해 보세요" /><button className="rounded-[7px] bg-gold px-[22px] py-3 font-bold text-[#183d35]">검색</button></form>
    </section>
    <section className="mx-auto max-w-[1200px] px-7 py-16 pb-[90px] max-sm:px-[18px] max-sm:py-12"><div className="mb-6 flex items-end justify-between"><div><p className="text-[11px] font-bold tracking-[.18em] text-sage">EXPLORE FOODHUB</p><h2 className="my-2 text-[30px] font-bold tracking-[-1px]">{name ? `‘${name}’ 검색 결과` : "맛집 둘러보기"}</h2></div>{name && <Link className="text-sm text-sage" href="/">전체 보기 →</Link>}</div>
      {state.loading ? <p className="px-5 py-[70px] text-center text-[#667971]">맛집을 불러오는 중이에요.</p> : state.error ? <p className="px-5 py-[70px] text-center text-[#667971]" role="alert">{state.error}</p> : state.foods.length === 0 ? <p className="px-5 py-[70px] text-center text-[#667971]">검색 결과가 없어요. 다른 식당 이름을 검색해 보세요.</p> : <div className="grid grid-cols-4 gap-[22px] max-[850px]:grid-cols-2 max-[520px]:gap-3">{state.foods.map((food) => <Link className="overflow-hidden rounded-xl border border-[#e8ece5] bg-white transition-transform hover:-translate-y-1" href={`/detail/${food.id}`} key={food.id}><img className="block aspect-[4/3] w-full object-cover" src={food.image} alt={`${food.resName} 음식 사진`} /><div className="p-[18px] max-sm:p-3"><div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:items-start"><h3 className="m-0 text-[17px] font-bold">{food.resName}</h3><span className="whitespace-nowrap font-bold text-[#b47922]">★ {food.rating}</span></div><p className="text-sm text-[#74827b]">{food.foodName}</p><span className="text-xs text-[#4e7c68]">{food.tag}</span></div></Link>)}</div>}
    </section>
  </>;
}
