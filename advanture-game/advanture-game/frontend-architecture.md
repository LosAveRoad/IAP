# 前端架构图（advanture-game）

## 一、组件树状关系（页面级）
- App
  - NavBar（全局导航）
  - Router（前端路由）
    - HomePage（首页：人物简介 + 任务列表）
      - Profile（人物信息展示）
      - TaskList（任务列表/树）
    - QuestPage（任务详情页：树状进度与编辑）
      - QuestDisplay（单任务/子树的进度展示）

说明：当前仓库未安装路由库，如采用 react-router-dom，则在 App 中配置路由并在 NavBar 触发页面切换。

## 二、组件职责、props 与 state

- NavBar
  - 职责：展示应用标题与导航项，负责页面跳转或设置当前视图
  - props：
    - currentPage（可选）：当前页面标识
    - onNavigate(pageKey)（可选）：触发导航回调
  - state：无（或本地高亮状态）
  - 依赖 API：无

- HomePage
  - 职责：容器组件，汇总人物信息与顶层任务树/列表
  - props：无（或从 App 继承当前用户）
  - state：
    - profile（人物信息，来源 Profile 或统一由 Home 拉取后下发）
    - quests（任务树根节点/顶层列表，来源 TaskList 或统一由 Home 拉取后下发）
  - 依赖 API：
    - GET /api/profile（获取人物信息）
    - GET /api/quests（获取任务树根与各层节点）

- Profile
  - 职责：展示人物信息（name、experience、money 或 level）
  - props：
    - profile（对象，可选：若由父组件传入）
    - onRefresh（函数，可选：触发重新拉取）
  - state：
    - 本地：profile（若组件内自行拉取）
  - 依赖 API：
    - GET /api/profile（若组件内自行拉取）

- TaskList
  - 职责：以列表或树的形式展示任务（最多四层结构），支持展开/收起与选择
  - props：
    - quests（数组/树）：任务数据
    - onSelect(questId)：当选择某个任务节点时，通知父组件
  - state：
    - 展开/折叠状态（per node）
    - 选中项（selectedId）
  - 依赖 API：
    - GET /api/quests（若组件内自行拉取）

- QuestPage
  - 职责：展示某个任务节点的详细信息与进度，可进行编辑
  - props：
    - questId（字符串）：当前查看的任务节点 id
  - state：
    - quest（对象/子树）：当前任务节点详情
  - 依赖 API：
    - GET /api/quests/:id（拉取单节点详情与子节点）
    - PATCH /api/quests/:id（更新进度或完成状态）

- QuestDisplay
  - 职责：在页面内可视化任务进度（进度条、百分比等）
  - props：
    - quest（对象）：包含 { parent, name, total_amount, unit, children[], layer, disp_date, progress }
  - state：无（或本地 UI 状态，如展开层级）
  - 依赖 API：无（数据由父组件传入）

## 三、数据结构（对齐 dev.md）
- Quest（节点）
  - 字段：{ parent, name, total_amount, unit, children: [], layer: 0|1|2|3, disp_date: { date, complete?, progress }, progress }
  - 约束：树状结构，最多四层
- Profile（人物）
  - 字段：{ name, experience, money }

## 四、数据流与加载策略
- 统一拉取策略（推荐）：
  - 由页面容器（HomePage、QuestPage）通过 useEffect 拉取数据，然后将数据通过 props 下发到子组件（Profile、TaskList、QuestDisplay）
  - 优点：请求集中、数据来源单一，便于调试与缓存
- 组件内拉取策略（可选）：
  - 某些展示组件（如 Profile）也可在内部 useEffect 拉取自身数据
  - 注意：避免重复请求；父子约定好谁负责数据来源

## 五、API 约定与状态管理
- 使用绝对路径请求（Vite 代理）：
  - GET "/api/profile": 返回 { name, experience, money }
  - GET "/api/quests": 返回顶层树数据（数组或单根对象）
  - GET "/api/quests/:id": 返回指定节点的子树与详情
  - PATCH "/api/quests/:id": 更新进度（请求体包含 progress 或完成状态）
- 错误与加载状态：
  - 页面容器维护 loading/error 状态并下发占位渲染

## 六、当前完成情况评估（基于仓库现状）
- 组件：
  - 已看到 <NavBar/> 与 <Profile/> 的初版文件，尚未发现 TaskList、QuestDisplay 的代码文件
  - Profile 目前未导入数据请求工具且无 useState/useEffect 来管理 profile 数据；JSX 直接引用 profile.name 等可能在数据未加载时报错
- 路由：
  - 项目未安装 react-router-dom，路由尚未配置
- 样式：
  - NavBar.css 存在，其他组件样式未见（或未创建）
- API：
  - advanture-game 项目未检测到后端或 Vite 代理配置，/api/* 请求需要后端与代理支持（可参考另一个 catbook-react 项目的 server 与 vite 代理配置）

## 七、下一步建议（落地到文件与改动）
1. 路由与页面骨架：安装并配置 react-router-dom，在 App 中定义 HomePage 与 QuestPage
2. 数据加载：
   - HomePage 中 useEffect 拉取 /api/profile 与 /api/quests
   - QuestPage 中 useEffect 拉取 /api/quests/:id
3. 组件完善：
   - Profile：加入 useState/useEffect 或改为纯展示组件，数据由父组件传入
   - TaskList：实现树展示、展开折叠、选择回调
   - QuestDisplay：实现进度可视化（百分比、条形图等）
4. API 对接：在 vite.config.js 配置 /api 代理指向后端（如 http://localhost:3000），并在后端实现对应路由
5. 错误与加载态：统一在页面层做 loading/error，占位渲染