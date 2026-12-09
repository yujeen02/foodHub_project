<h1>🍽️ 나만의 맛집 사이트 만들기</h1>

## Next.js 리뉴얼 진행 중

`frontend/`에 Next.js App Router와 Tailwind CSS 기반 화면을 추가했습니다. 맛집 목록, 이름 검색, 상세 정보와 지도, 관리자 등록·수정·삭제를 제공하며, 현재 데이터는 기존 Express/MySQL 서버에서 가져옵니다. 아래의 기존 기능 설명은 리뉴얼 전 프로젝트 기록입니다.

### 실행 방법

Node.js 20.9 이상과 기존 `foodhub.foodlist` MySQL 테이블이 필요합니다. 이 저장소에는 기존 DB 생성 스키마와 초기 데이터가 포함되어 있지 않습니다.

1. 루트의 `.env.example`을 `.env.local`로 복사하고 DB 접속 정보와 네이버 지도 클라이언트 ID를 입력합니다. 지도 ID가 없으면 나머지 화면은 사용할 수 있지만 지도는 표시되지 않습니다.
2. 터미널에서 기존 백엔드를 실행합니다.

   ```bash
   npm install
   npm start
   ```

3. 다른 터미널에서 Next.js 프론트엔드를 실행합니다.

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. `http://localhost:3001`에서 확인합니다. Express는 `http://localhost:3000`에서 실행됩니다. 백엔드 주소를 바꾸려면 Next.js 개발 서버 실행 또는 프로덕션 빌드 전에 `BACKEND_URL` 환경 변수를 지정하세요.

`npm run build`와 `npm start`는 `frontend/`에서 프로덕션 빌드와 실행에 사용할 수 있습니다. 기존 Express 화면도 3000 포트에서 계속 사용할 수 있습니다.

**관리자 기능은 아직 인증과 권한 검사가 없습니다.** 로컬 개발용으로만 사용하고, 공개 배포 전에는 서버 측 인증·인가와 업로드 검증을 구현해야 합니다. 기존 DB 비밀번호가 저장소 기록에 남아 있다면 해당 비밀번호도 변경하세요.

### 이후 학습 방향

- 백엔드 API를 Java와 Spring Boot로 단계적으로 이전합니다. 현재 Express API는 전환을 위한 임시 연결입니다.
- C HTTP 서버는 별도의 학습 프로젝트로 소켓과 HTTP 처리부터 구현합니다. 현재 Next.js는 서버 렌더링을 사용하므로 C 정적 파일 서버만으로 그대로 실행할 수는 없습니다.

<p><strong>📌 사용자는 원하는 맛집을 확인하고, 관리자는 맛집 정보를 저장 및 수정할 수 있는 웹사이트입니다.</strong><br />
네이버 맵 API를 활용하여 위치 정보를 확인하고, 검색 기능을 통해 원하는 맛집을 손쉽게 찾을 수 있습니다.</p>

<hr />

<h2>🚀 주요 기능</h2>

<h3>🎛 관리자 페이지 (맛집 정보 저장)</h3>
<ul>
  <li>맛집 정보 입력 및 유효성 검사 ✅</li>
  <li>맛집 정보 수정 및 삭제 ✏️</li>
</ul>

<p><strong>📌 유효성 검사</strong><br />사용자가 필수 항목을 입력하지 않을 경우, 아래와 같이 각 항목 아래에 빨간색 문구로 오류 메시지가 출력됩니다.</p>
<img src="https://github.com/user-attachments/assets/99006520-6768-41f2-91a6-866bf562514f" alt="유효성 검사" width="auto" />
<p><strong>📌 저장 버튼 클릭 시</strong><br />- 이미지 및 입력 데이터를 <code>FormData</code>를 활용해 서버로 전송</p>
<img src="https://github.com/user-attachments/assets/22a05f60-6f87-441b-a9de-5e06630353bc" alt="내용 저장" width="auto" />

<p><strong>📌 수정 페이지로 이동</strong><br />- 기존 데이터 불러오기 및 수정 후 저장 가능</p>
<img src="https://github.com/user-attachments/assets/df6a756b-13a2-4a4d-bcb2-2824c93dcc96" alt="수정 페이지" width="auto" />
<img src="https://github.com/user-attachments/assets/f6029af3-4524-462b-b1af-4e6ba411010f" alt="내용 수정" width="auto" />

<p><strong>📌 내용 삭제</strong><br />- 맛집 정보 삭제 가능</p>
<img src="https://github.com/user-attachments/assets/f84d3529-73b4-47d7-a52a-941b6fa14d97" alt="내용 삭제" width="auto" />

<hr />

<h3>🏠 메인 페이지 (맛집 목록)</h3>
<ul>
  <li>최신 등록된 맛집 목록을 한눈에 확인 가능 🏡</li>
  <li>검색창에서 식당명을 입력하면 원하는 맛집으로 이동 가능 🔍</li>
</ul>

<img src="https://github.com/user-attachments/assets/cba98846-a35a-44ff-936d-cfbc7084843e" alt="맛집 목록" width="auto" style="margin-bottom:10px;" />
<img src="https://github.com/user-attachments/assets/3b123df5-a821-44cb-a4d1-447fc3e92c60" alt="검색 기능" width="auto" />

<hr />

<h3>📍 상세 페이지</h3>
<ul>
  <li><strong>네이버 맵 API</strong>를 활용하여 맛집 위치 확인 가능 🗺️</li>
  <li>추천 맛집을 보며 다른 식당도 함께 탐색 가능 🍜</li>
</ul>

<p><strong>📌 위치 확인 (네이버 맵 API)</strong></p>
<img src="https://github.com/user-attachments/assets/9b56137c-5e94-4d1e-8b4f-17ea18fbb647" alt="네이버맵 위치" width="auto" />

<p><strong>📌 추천 맛집 확인 및 상세 페이지 이동</strong></p>
<img src="https://github.com/user-attachments/assets/08e1e842-9465-4f79-af05-6b5701a4473a" alt="추천 맛집" width="auto" />

<hr />

<h2>🧠 주요 로직 설명</h2>

<h3>📌 데이터 등록 (관리자 페이지)</h3>
<ul>
  <li>사용자가 맛집 정보를 입력하고 저장 버튼 클릭</li>
  <li><code>FormData</code> 객체로 이미지와 텍스트 데이터를 함께 전송</li>
  <li>서버에서는 <code>multer</code>로 이미지를 저장하고, MySQL에 등록</li>
</ul>

<pre>
  <code>
axios.post("/save/post/test", formData, {
headers: { "Content-Type": "multipart/form-data" },
});
  </code>
</pre>


<h3>✅ 유효성 검사 항목</h3>
<ul>
  <li>메인 이미지, 서브 이미지 2장 필수</li>
  <li>가게명, 음식명, 해시태그, 가격, 주소, 위도, 경도, 평점, 음식평 모두 필수 입력</li>
  <li><code>isNaN()</code>을 사용해 숫자 입력 유효성 검사</li>
</ul>

<h3>🗑 데이터 삭제</h3>
<ul>
  <li>삭제 버튼 클릭 시 해당 ID의 데이터를 <code>DELETE</code> 요청</li>
  <li>삭제 후 페이지 새로고침</li>
</ul>

<pre>
  <code>
axios.delete(`/save/delete/${id}`);
  </code>
</pre>

<h3>✏️ 데이터 수정</h3>
<ul>
  <li>수정 버튼 클릭 → input 필드로 전환</li>
  <li>수정 완료 후 <code>PUT</code> 요청 전송</li>
  <li>이미지 미등록 시 기존 이미지 유지</li>
</ul>

<pre>
  <code>
axios.put(`/save/update/${id}`, formData, {
headers: { "Content-Type": "multipart/form-data" },
});
  </code>
</pre>

<h3>📍 네이버 맵 API 연동</h3>
<ul>
  <li>등록된 위도/경도 기반으로 지도에 마커 표시</li>
  <li>마커 클릭 시 해당 맛집 위치 확인 가능</li>
</ul>

---

<h4>🛠 백엔드 구조 (MVC)</h4>
<ul>
  <li><strong>Model:</strong> MySQL 쿼리 정의 (등록, 수정, 삭제, 조회)</li>
  <li><strong>Controller:</strong> 요청 처리 및 렌더링</li>
  <li><strong>Route:</strong> RESTful API 경로 설계</li>
</ul>

---

