# 재료 탐정 (Material Detective)

성효경TV 연재용 교육 게임. 역사 속 피로·파괴·응력 부식 균열 사고 현장에 조사관으로 들어가 원인을 밝혀내는 3D 웹 게임입니다.

- 시즌 1: 15개 사건 중 1~10화 공개 (베르사유의 차축, 두 동강 난 리버티선, 타이타닉의 이음매, 보스턴 당밀 탱크, 코멧 여객기, F-111, 실버 브리지, 성수대교, ICE 에셰데, 알로하 243편). 4~10화는 지금 한국어만
- 빌드 과정 없음: 저장소 루트를 그대로 정적 사이트로 배포하면 됩니다 (`index.html`이 사건 목록 첫 화면).

## 구성
- `index.html` 사건 목록과 진행 기록
- `ch1.html` ~ `ch3.html` 각 사건
- `js/` three.js 예제 모듈 (GLTFLoader, 후처리)
- `models/` 인물·소품 3D 모델 (glTF를 JSON으로 감싼 형태)
- `fonts/`, `img/` 글꼴과 썸네일

## 출처와 라이선스
- 엔진: three.js r128 (MIT)
- 3D 모델: Quaternius (CC0)
- 글꼴: Noto Serif KR, Pretendard (SIL Open Font License 1.1)
- 사건 해설의 출처와 재구성 범위는 각 사건의 판정 화면에 적혀 있습니다.

## Firebase Hosting 배포 (crackcase.web.app)
```
git clone https://github.com/grainsize/crackcase
cd crackcase
firebase login                                   # 처음 한 번만
firebase deploy --only hosting --project crackcase
```

## 실사 그래픽

- 소스 조각: `src/real_layer/` (a~g 공용, `chN_*` 화별). 고친 뒤 `python3 src/build_real.py` 로 `js/real.js`(1화), `js/real2.js`, `js/real3.js` 를 만든다. js 파일을 직접 고치지 않는다.
- 소재: `real/` (출처: `real/CREDITS.md`), 변환 도구: `src/real_tools/`
- 화를 다시 빌드하면 build_chN → build_i18n → `src/patch_real.py chN*.html` → `src/build_real.py` 순서로 실행
- 주소 옵션: `?real=0` 예전 그래픽, `?q=low` 저사양, `?auto=0` 자동 해상도 끔

- 4·5화는 `src/ch4`, `src/ch5` 를 고친 뒤 `python3 src/build_ch45.py 4 5 && python3 src/build_real.py` 로 다시 만든다(틀은 ch2.html).
- 6~10화는 화마다 `src/chN/case.js` 한 파일이고 공용 코드는 `src/lib`, 실사 층은 `src/real_layer/chx_*`(→ `js/real6.js`)이다. `python3 src/build_ch.py 6 7 8 9 10 && python3 src/build_real.py` 로 다시 만든다.
