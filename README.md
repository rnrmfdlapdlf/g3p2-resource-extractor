# 창세기전3 파트2 리소스 추출기

## Use

1. `g3p2-resource-extractor.html`을 브라우저에서 연다.
2. 게임 설치 폴더를 선택한다.
3. `추출 ZIP 만들기`를 누른다.
4. 생성된 ZIP을 내려받는다.

스프라이트 추출을 선택하면 세이브 에디터의 `public/face-icons`와 같은 얼굴 코드 목록만 함께 렌더링해 ZIP 최상위 `face-icons/` 폴더에 `0000.png` 형식으로 저장한다.

## Build

```
npm run build
```

빌드 결과:

```text
dist/g3p2-resource-extractor.html
```
