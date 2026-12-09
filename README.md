# 멍게의 바카라 🐚

**24시간 공용 테이블**에서 모두가 같은 회차·카드·출목표를 함께 보는 **무료 연습 게임**입니다.
실제 돈을 걸지 않고, 충전·환전 기능이 없습니다. 점수와 칩은 앱 안에서만 쓰는 연습용입니다.

## 공용 테이블 (24시간)

- 회차는 서버 시각 기준 **18초 고정 사이클**(베팅 10초 + 오픈/결과 8초)로 24시간 끊김 없이 진행됩니다.
  `roundId = floor((serverNow - EPOCH) / 18000) + 1`, 한 슈는 60판(`shoeId`)입니다.
- 8덱 셔플 순서는 서버 비밀 키(HMAC-SHA256)로 슈마다 결정론적으로 만들어지고,
  **베팅 중에는 카드를 내려주지 않습니다.** 오픈 시간(10~18초)에만 이번 판 카드가 공개되어
  모든 기기가 같은 순간에 멍게 손 모션으로 오픈합니다.
- 앱을 열면 서버 시각과 동기화해 지금 진행 중인 회차에 바로 합류합니다(베팅 중이면 남은 초부터, 오픈 중이면 바로 오픈/결과부터).
- 출목표(빅로드·비드로드)와 P/B/T·페어 누적은 공용이라 어느 기기에서 봐도 같습니다.
- 보유 연습 칩(`balance`)만 각자 기기(localStorage)에 저장되고, 실시간 TOP 10 랭킹에 반영됩니다.
- API: `GET https://mungge-shop.vercel.app/api/baccarat-rank?table=1` (새 서버리스 함수 없이 기존 `_baccarat_bot.js` 안에서 처리)

## 화면

- 스피드 바카라 3단 구도: 멍게 딜러 스테이지(10초 원형 카운트다운) → 화이트 출목표(빅로드·비드로드) → 베팅 존
- 딜러 스테이지 오른쪽에 실시간 랭킹 TOP 10 미니 위젯이 항상 떠 있고, 누르면 큰 랭킹 창이 열립니다 (라운드가 끝날 때마다 자동 갱신)
- 카드가 깔릴 때 멍게 손이 모서리를 까서 오픈하고, 카드가 한 장씩 열릴 때마다 점수 배지(파랑 P·빨강 B)와 베팅존 숫자가 올라갑니다
- 출목표는 빅로드 12×4 · 비드로드 4×4 정사각 격자로, 원형 마커가 셀 정중앙에 꽉 차게 그려집니다
- 칩을 베팅존에 올리면 보유 연습 칩에서 바로 차감되고, 취소하면 그대로 돌아옵니다 (정산 때는 원금+수익만 더함)

- **웹(아이폰·안드로이드 공통)**: https://mungge888.github.io/mungge-baccarat/
  - iPhone Safari에서 열고 **공유 → 홈 화면에 추가** 하면 앱처럼 전체 화면으로 실행됩니다.
- **안드로이드 APK**: [mungge-baccarat.apk 내려받기](https://github.com/mungge888/mungge-baccarat/releases/download/v1.0/mungge-baccarat.apk) → 휴대폰에서 '출처를 알 수 없는 앱 허용' 후 설치 (debug 서명, 약 0.5MB)
- APK는 `com.mungge.baccarat` / minSdk 24 / targetSdk 34, 인터넷 권한 없이 동작합니다.
  - ⚠️ APK는 내장된 **오프라인 이전 버전** 화면으로 실행되어 공용 테이블에는 접속하지 않습니다. 공용 테이블은 웹(위 주소)으로 즐겨 주세요.

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 게임 전체(HTML/CSS/JS/폰트 내장). 공용 테이블 서버와 통신 |
| `manifest.json` | PWA 매니페스트 (`멍게의 바카라`, standalone, #061b14) |
| `sw.js` | 캐시 서비스워커 (문서는 네트워크 우선 → 항상 최신) |
| `icons/` | 홈 화면·런처 아이콘 (골드 멍게 엠블럼 + 에메랄드 배경) |
| `android/` | 순수 Android WebView 래퍼 (`com.mungge.baccarat`, assets에 앱 셸 내장) |
| `.github/workflows/build-apk.yml` | GitHub Actions로 debug APK 빌드 |

## 안드로이드 APK 빌드

`android/` 는 외부 라이브러리 없이 Android Gradle Plugin 만 사용합니다.

```bash
cd android
gradle :app:assembleDebug
# 결과: android/app/build/outputs/apk/debug/app-debug.apk
```

인터넷 권한을 넣지 않았기 때문에 APK는 네트워크에 접속할 수 없습니다. 게임 파일은
`android/app/src/main/assets/index.html` 로 내장되어 있습니다.

## 안전 원칙

- 충전·환전·입금·출금 기능 없음
- 외부 사이트·도박 사이트 링크 없음
- 실제 금전 거래 없음 (연습용 칩만)
