"use client";

import { useEffect, useRef, useState } from "react";

export default function RestaurantLocationMap({ food }) {
  const element = useRef(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    let script;
    const showMap = () => {
      if (cancelled || !element.current || !window.naver?.maps) return;
      const latitude = Number(food.latitude), longitude = Number(food.longitude);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) { setError("위치 정보를 확인할 수 없어요."); return; }
      const position = new window.naver.maps.LatLng(latitude, longitude);
      const map = new window.naver.maps.Map(element.current, { center: position, zoom: 15 });
      new window.naver.maps.Marker({ position, map });
    };
    if (window.naver?.maps) showMap();
    else fetch("/config").then((response) => { if (!response.ok) throw new Error(); return response.json(); }).then(({ NCP_CLIENT_ID }) => {
      if (!NCP_CLIENT_ID) throw new Error();
      if (cancelled) return;
      script = document.createElement("script");
      script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${encodeURIComponent(NCP_CLIENT_ID)}`;
      script.onload = showMap;
      script.onerror = () => { if (!cancelled) setError("지도를 불러오지 못했어요."); };
      document.head.appendChild(script);
    }).catch(() => { if (!cancelled) setError("지도 설정을 확인해 주세요."); });
    return () => { cancelled = true; if (script) { script.onload = null; script.onerror = null; } };
  }, [food]);
  return <>{error && <p role="status" className="text-sm text-[#a43f20]">{error}</p>}<div ref={element} className="h-[220px] rounded-lg bg-[#eef1ed]" aria-label="맛집 위치 지도" /></>;
}
