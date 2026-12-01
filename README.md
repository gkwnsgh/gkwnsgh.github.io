# 하준호 포트폴리오

링크나 QR로 열면 프로젝트가 둥근 버블 격자로 나오고, 버블을 누르면 그 프로젝트의 이야기(왜 만들었나, 어떤 절차로 만들었나, 어떤 결과가 있었나)가 같은 틀로 열려요.

## 폴더 구성

| 파일 | 하는 일 |
|---|---|
| `index.html` | 시작 화면 (고칠 일 거의 없음) |
| `style.css` | 색과 모양 |
| `app.js` | 버블 격자와 상세 화면을 만드는 코드 (고칠 일 거의 없음) |
| `projects.js` | **프로젝트 내용. 여기만 고치면 돼요** |
| `images/` | 프로젝트 화면 이미지를 넣는 폴더 |
| `qr.png` | 사이트 주소 `https://gkwnsgh.github.io/` 로 연결되는 QR |

## 새 프로젝트 추가하기

1. `projects.js`를 열어요.
2. 맨 위 설명 안의 템플릿 블록을 복사해서 목록 맨 끝(`];` 바로 위)에 붙여넣어요. 블록 끝의 쉼표를 빼먹지 마세요.
3. `id`는 영어 소문자와 하이픈으로 써요 (예: `"my-project"`). 이 값이 프로젝트의 고유 주소(`#/my-project`)가 돼요.
4. 칸을 채워요. 안 쓰는 칸은 비워 두면 화면에 안 나와요.
5. 화면 이미지는 `images/` 폴더에 넣고 `images: [{ src: "images/파일이름.png", alt: "설명" }]` 으로 적어요.
6. 올려요 (아래 "GitHub에 올리기").

Claude Code에게 맡기려면 이렇게 말하면 돼요.

> projects.js에 새 프로젝트를 추가해줘. 이름은 ○○, 한 줄 소개는 ○○, 왜 만들었는지는 ○○, 과정은 ○○, 결과는 ○○야.

## 글 수정하기

화면에 보이는 글은 모두 `projects.js`에 들어 있어요. 이 파일만 고치면 돼요.

**방법 A. GitHub 웹에서 바로 고치기 (가장 쉬워요)**
1. 저장소 페이지에서 `projects.js`를 눌러요.
2. 오른쪽 위 연필 아이콘(Edit this file)을 눌러 글을 고쳐요.
3. 오른쪽 위 **Commit changes...** → **Commit changes**를 누르면 1~2분 뒤 사이트에 반영돼요.

**방법 B. 내 컴퓨터에서 고치기**
1. `projects.js`를 VS Code나 메모장으로 열어요.
2. 고친 뒤 저장하고, `index.html`을 더블클릭해서 내 컴퓨터에서 먼저 확인해요.
3. 맞으면 아래 세 줄로 올려요.

```
git add .
git commit -m "글 수정"
git push
```

**고칠 때 지킬 것**
- 글은 따옴표(`"..."`) 안에서만 바꿔요. 따옴표와 끝의 쉼표(`,`)는 지우지 마세요.
- 글 안에 따옴표를 쓰고 싶으면 작은따옴표(`'...'`)를 써요.
- `why`, `how`, `result`, `next`는 한 줄이 한 문장 단위예요. 줄을 늘리려면 같은 모양의 줄을 복사해서 붙여넣어요.
- 써볼 수 있는 사이트 주소는 `demo` 칸에 적어요. 비워 두면 "데모 보기" 버튼은 안 보여요.
- 저장소 주소는 `github` 칸에 적어요. 비워 두면 버튼이 "GitHub 저장소 준비 중"으로 보여요.
- 고친 뒤 화면이 비어 보이면 따옴표나 쉼표가 빠진 거예요. 방금 고친 곳을 다시 확인하세요.

## GitHub에 올리기 (처음 한 번)

1. GitHub에서 새 저장소를 만들어요. 이름은 반드시 **`gkwnsgh.github.io`**, **Public**, 체크박스는 모두 비워요.
2. 이 폴더에서 터미널을 열고 아래를 순서대로 입력해요.

```
git init
git branch -M main
git add .
git commit -m "first commit"
git remote add origin https://github.com/gkwnsgh/gkwnsgh.github.io.git
git push -u origin main
```

3. 저장소 페이지 → **Settings** → **Pages** → Source는 **Deploy from a branch**, Branch는 **main** / **/(root)** → **Save**
4. 1~2분 뒤 `https://gkwnsgh.github.io/` 로 열려요. 이 주소가 포트폴리오 링크이고, `qr.png`가 같은 주소의 QR이에요.

## 고친 뒤 다시 올리기

```
git add .
git commit -m "update"
git push
```

## 알아두면 좋은 점

- 저장소 이름을 `gkwnsgh.github.io`가 아닌 다른 이름으로 만들면 주소가 `https://gkwnsgh.github.io/저장소이름/` 으로 바뀌어요. 그러면 `qr.png`도 그 주소로 다시 만들어야 해요.
- Public 저장소와 사이트는 누구나 볼 수 있어요. 비밀번호, 인증 코드(예: 과제 제출 사이트의 교수 인증 코드), 실제 학생 명단은 올리지 마세요.
- 화면 이미지는 이름이나 학번이 보이지 않는 것으로 골라요.
- 각 프로젝트는 `#/id` 주소로 바로 열 수 있어서, 특정 프로젝트만 공유할 수도 있어요.
