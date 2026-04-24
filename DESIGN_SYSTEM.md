# Photopot Design System

draft UI(`app/consumer/page.tsx`, `app/business/page.tsx`, `app/admin/page.tsx`, `app/feedback-admin/page.tsx`)에서 추출한 토큰 + Atomic 컴포넌트 + Storybook입니다. 디자이너는 이 Storybook을 기준으로 Claude Code와 협업하면 됩니다.

## Stack

- Next.js 16 (app router) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme inline` in `app/globals.css`)
- Package manager: pnpm (pnpm-lock.yaml 기준; package-lock.json도 존재)
- Storybook 이전에 없었으며 `@storybook/nextjs`로 새로 도입

## 기존 상태

- `app/globals.css`에 `--color-primary/primary-light/primary-dark/primary-bg` + warning/danger/success 변수가 존재
- 공용 컴포넌트는 `app/components/`에 3개(Agentation 관련 + PolicyForm)만 있고, 실제 UI 패턴은 `page.tsx` 내부에 JSX로 인라인 구현
- Storybook·토큰 파일·Atomic 구조 없음

분류: **Partial**. 기존 브랜드 변수는 유지하고, 이 위에 primitive + semantic 두 층을 얹었습니다.

## Token 구조

두 개 층이 있습니다.

1. **Primitive** (`tokens/primitive.ts`) — 의미 없는 원시 스케일입니다. `gray.00~1000`, `pink.100~1000`, `green/red/yellow/blue` 램프 + spacing·radius·shadow·typography 스케일.
2. **Semantic** (`tokens/semantic.ts` + `src/styles/tokens.css`) — `{property}.{role}-{variant}[-{state}]` 명명으로 의미를 부여. primitive를 참조하기만 함.

**규칙**: 컴포넌트·페이지 코드는 **semantic만** 참조합니다. 새 색이 필요하면 semantic에 role을 추가하고, 그 semantic이 가리킬 primitive도 (없으면) 추가합니다. primitive를 UI에서 직접 쓰는 건 foundations 스토리 외에는 금지입니다.

### 명명 규칙 예시

```
fg.neutral-solid       → 본문 텍스트 (gray.900)
fg.brand-solid         → 브랜드 강조 텍스트 (pink.600)
bg.brand-solid         → 1차 CTA 배경 (pink.600)
bg.brand-solid-pressed → CTA 눌림 상태 (pink.700)
bg.critical-weak       → 에러 안내 배경 (red.100)
stroke.neutral-muted   → 기본 구분선 (gray.300)
```

## Color palette (primitive)

| 패밀리 | 스텝 | 용도 |
|---|---|---|
| gray    | 00, 100–1000 | neutral 텍스트/배경/테두리 |
| pink    | 100–1000     | 브랜드(포토팟 pink) |
| green   | 100–800      | positive/success |
| red     | 100–800      | critical/error |
| yellow  | 100–800      | warning/star rating |
| blue    | 100–700      | informative/focus |

## Semantic map (발췌)

### fg
| 토큰 | primitive | 예시 |
|---|---|---|
| fg.neutral-solid   | gray.900  | 본문 |
| fg.neutral-muted   | gray.600  | 보조 텍스트 |
| fg.neutral-subtle  | gray.400  | placeholder |
| fg.brand-solid     | pink.600  | 브랜드 아이콘/링크 |
| fg.critical-solid  | red.600   | 에러 메시지 |
| fg.positive-solid  | green.600 | 완료/확정 |
| fg.warning-solid   | yellow.500| ★ 별점, 주의 |

### bg
| 토큰 | primitive | 예시 |
|---|---|---|
| bg.layer-default         | gray.00  | 카드/모달 표면 |
| bg.layer-app             | #fff7fa  | 앱 전체 배경 |
| bg.neutral-weak          | gray.100 | 필드/섹션 배경 |
| bg.brand-solid           | pink.600 | 1차 CTA |
| bg.brand-solid-pressed   | pink.700 | CTA 눌림 |
| bg.brand-weak            | pink.100 | 브랜드 톤 면 |
| bg.critical-weak         | red.100  | 에러 알림 톤 |
| bg.positive-weak         | green.100| 성공 토스트 톤 |
| bg.warning-weak          | yellow.100| 경고 배너 톤 |

### stroke
| 토큰 | primitive | 예시 |
|---|---|---|
| stroke.neutral-subtle | gray.200 | divider |
| stroke.neutral-muted  | gray.300 | 입력/카드 테두리 |
| stroke.brand-solid    | pink.600 | 키워드 pill |
| stroke.focused        | blue.500 | 키보드 포커스 링 |

## Component inventory

### Atoms
| 컴포넌트 | variants / props |
|---|---|
| Button      | variant: primary · secondary · ghost · danger; size: sm · md · lg; `fullWidth`, `loading` |
| Input       | inputSize: sm · md · lg; `error`, `leadingIcon`, `trailingIcon` |
| Tag         | 키워드 pill (브랜드 테두리 + 흰 배경) |
| Badge       | tone: neutral · brand · positive · critical · warning · informative |
| Chip        | `active` 토글 — 필터/탭 칩 |
| StarRating  | `value` (0–5), `size`, `showNumber` |

### Molecules
| 컴포넌트 | 설명 |
|---|---|
| SearchBar   | 아이콘 + 입력 + 클리어. 홈 상단에서 사용 |
| SectionTitle| `captionAbove` / `headingOnly` variant, 선택적 action 슬롯 |
| InfoRow     | 좌측 label / 우측 value, `emphasize`로 총액 강조 |
| ListItem    | leading/subtitle/trailing + chevron. 알림·예약·메뉴 |
| StatCard    | 아이콘 + 라벨 + 값 + 서브. 대시보드 지표 |
| AlertBox    | tone: informative · positive · warning · critical. 인라인 안내 |

### Organisms
| 컴포넌트 | 설명 |
|---|---|
| Header      | 뒤로 + 제목 + 알림 bell(미확인 도트). 모든 상단 |
| GNB         | 하단 3탭(홈/카테고리/MY). `depth` prop으로 depth ≥ 2에서 자동 숨김 |
| StudioCard  | 도메인 카드. `layout: vertical / horizontal`, BEST/HOT 뱃지, 별점, 가격 |

### Foundations 스토리
- `Foundations/Color` — primitive 램프 + semantic fg/bg/stroke 색상표
- `Foundations/Typography` — 10개 role 샘플
- `Foundations/Spacing` — primitive 스케일 + component/layout semantic
- `Foundations/Radius & Shadow` — primitive + semantic 대조

## 시스템 확장 레시피

### 1. 새 semantic 색상 추가
1. `tokens/primitive.ts`의 알맞은 램프에 스텝이 없으면 추가
2. `tokens/semantic.ts`의 `semantic.fg` / `bg` / `stroke`에 role 추가
3. `src/styles/tokens.css`에 대응 `--fg-*` / `--bg-*` 변수 추가
4. 컴포넌트에서 `var(--xxx-yyy)`로 사용

### 2. Atom에 새 variant 추가
예: Button에 `tertiary` 추가 → `variantMap`에 항목 추가 → Button.stories.tsx에 스토리 하나 추가.

### 3. 스크린 패턴을 molecule로 승격
페이지에서 동일 JSX가 2회 이상 등장 → `src/components/molecules/XxxRow.tsx`로 이동 → co-located `.stories.tsx` 작성 → 원본 페이지에서 import로 치환(한 번에 가능한 경우에만).

## 의도적으로 보류한 것

- **페이지 리팩터링**: `consumer/business/admin/page.tsx`가 각각 2,000 라인 수준이라 한 번에 치환하면 회귀 위험이 큼. 신규 기능부터 새 컴포넌트를 쓰고, 기존 코드는 점진 치환 권장.
- **추가 molecule 후보** (다음 패스 대상): FormField, ModalShell, BottomSheet, NotificationItem, CalendarDay, TimeSlotGrid, NoShowAlert, ReviewCard, BookingRow, SettlementRow, AdminSidebar, DataTable.
- **Tailwind semantic 클래스 별칭**: 현재 컴포넌트는 `bg-[var(--bg-brand-solid)]` arbitrary-value로 참조합니다. Tailwind v4의 `@theme`에 semantic 매핑을 추가하면 `bg-brand`로 단축 가능. 현 단계에서는 기존 `@theme inline` 브랜드 변수와 충돌하지 않도록 CSS 변수 경로만 사용.
- **motion / z-index / breakpoint 토큰**: skill 가이드에 따라 스코프 제외.

## 디자이너 워크플로우

1. `pnpm storybook`으로 Storybook 실행
2. Foundations 섹션에서 현재 시스템 확인
3. Atoms → Molecules → Organisms 순서로 원하는 컴포넌트를 찾아 controls로 variant 실험
4. 수정이 필요하면 Claude Code에 "X 컴포넌트에 Y variant 추가" 요청. Claude는 `src/components/**/*.tsx` + 스토리를 함께 업데이트
5. `DESIGN_SYSTEM.md` 확장 레시피를 따라 새 token/variant를 커밋. 원본 `app/` 페이지는 필요 시점에 점진 치환
