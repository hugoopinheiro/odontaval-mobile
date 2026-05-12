# ODONTAVAL — Mobile App

Aplicativo mobile para acompanhamento e avaliação clínica de estudantes de Odontologia.

---

## 🗂️ Estrutura de Pastas

```
odontaval/
├── app/                          # Expo Router — todas as rotas
│   ├── _layout.tsx               # Root layout (QueryClient + hydrate auth)
│   ├── index.tsx                 # Redirect inteligente (auth check)
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── login.tsx             # Tela de login
│   │   └── register.tsx          # Tela de cadastro de aluno
│   └── (app)/
│       ├── _layout.tsx           # Guard de autenticação
│       ├── (tabs)/
│       │   ├── _layout.tsx       # Tab bar (Avaliações / Relatórios / Mais)
│       │   ├── avaliacoes.tsx    # Listagem de avaliações
│       │   ├── relatorios.tsx    # Gráficos e indicadores
│       │   └── mais.tsx          # Perfil e configurações
│       └── evaluation/
│           └── [id].tsx          # Detalhes da avaliação
│
├── src/
│   ├── types/
│   │   └── index.ts              # Todos os tipos TypeScript
│   ├── lib/
│   │   ├── api.ts                # Axios client (interceptors JWT)
│   │   └── queryClient.ts        # React Query config
│   ├── store/
│   │   └── authStore.ts          # Zustand — estado de autenticação
│   ├── services/
│   │   ├── authService.ts        # Login / Register / Me
│   │   ├── evaluationService.ts  # CRUD avaliações
│   │   ├── chartService.ts       # Dados de gráficos (+ mock data)
│   │   └── specialismService.ts  # Especialidades / Usuários
│   ├── hooks/
│   │   ├── useAuth.ts            # useMutation login/register
│   │   ├── useEvaluations.ts     # useQuery/useMutation avaliações
│   │   └── useCharts.ts          # useQuery gráficos
│   └── components/               # Componentes reutilizáveis
│       ├── AppHeader.tsx
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── EvaluationCard.tsx
│       ├── CriterionRow.tsx
│       ├── ConceptBadge.tsx
│       ├── SectionCard.tsx
│       └── StateComponents.tsx   # LoadingSpinner, EmptyState, ErrorState
│
├── app.config.ts
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
├── global.css
└── package.json
```

---

## 🚀 Instalação

```bash
cd odontaval
npm install
npx expo start
```

---

## 🔌 Endpoints Utilizados

### Existentes (spec fornecida — base: `http://localhost:8081`)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/login` | Login (email + password) |
| POST | `/api/auth/register` | Cadastro de usuário |
| GET | `/api/v1/evaluations` | Listar avaliações |
| GET | `/api/v1/evaluations/:id` | Detalhe da avaliação |
| POST | `/api/v1/evaluations` | Criar avaliação |
| PUT | `/api/v1/evaluations/:id` | Atualizar avaliação |
| DELETE | `/api/v1/evaluations/:id` | Deletar avaliação |
| GET | `/api/v1/specialisms` | Listar especialidades |
| GET | `/api/v1/exams` | Listar exames |
| POST | `/api/v1/exams` | Criar exame |

---

### 🆕 Novos Endpoints Necessários (Mockar no Backend)

#### 1. `GET /api/auth/me`
Retorna o usuário autenticado a partir do token JWT.

**Headers:** `Authorization: Bearer <token>`

**Response 200:**
```json
{
  "success": true,
  "code": 200,
  "data": {
    "id": "e6f16904-fa64-422a-86f0-1aba11d768f7",
    "name": "João Pedro da Silva",
    "email": "joao@email.com",
    "roles": ["STUDENT"]
  }
}
```

---

#### 2. `GET /api/v1/evaluations?studentId=:id&semester=:semester`
Filtro por aluno e semestre na listagem de avaliações.

**Query params:** `studentId` (UUID), `semester` (ex: `2025.1`) — ambos opcionais

**Response 200:**
```json
{
  "success": true,
  "code": 200,
  "data": [
    {
      "id": 1,
      "concept": 9.0,
      "createdAt": "2026-04-20T00:00:00.000Z",
      "exam": {
        "id": 1,
        "title": "Avaliação Periodontal",
        "date": "2026-04-20",
        "academicSemester": "2025.1(Segundo período)",
        "specialism": { "name": "Periodontia" },
        "professor": { "name": "Dr. João Francisco" },
        "goals": "Realizar diagnóstico e planejamento periodontal...",
        "serviceUnit": "Box 3"
      }
    }
  ]
}
```

---

#### 3. `GET /api/v1/charts/evaluations-by-specialism?semester=:semester`
Quantidade de avaliações agrupadas por especialidade.

**Response 200:**
```json
{
  "success": true,
  "code": 200,
  "data": [
    { "specialismName": "Periodontia", "count": 45 },
    { "specialismName": "Endodontia", "count": 32 },
    { "specialismName": "Dentística", "count": 28 },
    { "specialismName": "Cirurgia Oral", "count": 20 },
    { "specialismName": "Ortodontia", "count": 18 }
  ]
}
```

---

#### 4. `GET /api/v1/charts/evaluations-by-period?studentId=:id`
Evolução do conceito médio por semestre letivo.

**Response 200:**
```json
{
  "success": true,
  "code": 200,
  "data": [
    { "period": "2024.1", "avgConcept": 7.8 },
    { "period": "2024.2", "avgConcept": 8.28 },
    { "period": "2025.1", "avgConcept": 8.6 }
  ]
}
```

---

#### 5. `GET /api/v1/users?role=STUDENT`
Lista de alunos cadastrados (usado pelo professor ao criar avaliação).

**Response 200:**
```json
{
  "success": true,
  "code": 200,
  "data": [
    {
      "id": "uuid",
      "name": "João Pedro da Silva",
      "email": "joao@email.com",
      "roles": ["STUDENT"]
    }
  ]
}
```

---

## 🎨 Design System

- **Cor primária:** `#7C3AED` (Violet 600)
- **Tipografia:** System font
- **Estilização:** NativeWind (Tailwind CSS para RN)

## 🔐 Autenticação

- Token JWT armazenado em `expo-secure-store`
- Zustand (`authStore`) gerencia `user`, `token`, `isAuthenticated`
- Interceptor Axios adiciona `Authorization: Bearer <token>` automaticamente
- Redirect automático para login se token expirado (401)

## 📦 Principais Dependências

| Pacote | Uso |
|--------|-----|
| `expo-router` | Roteamento baseado em arquivos |
| `nativewind` | Tailwind CSS para React Native |
| `@tanstack/react-query` | Fetch, cache e sincronização de dados |
| `zustand` | Estado global (auth) |
| `axios` | HTTP client |
| `react-hook-form` + `zod` | Formulários com validação |
| `react-native-chart-kit` | Gráficos de barras e linha |
| `expo-secure-store` | Armazenamento seguro do JWT |
