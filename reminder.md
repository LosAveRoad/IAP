# Basic HTML and CSS

## HTML

1. 所有引入放在`<head>`里面
2. HTML 本质上是创建一些 nested boxes
3. 用 `dev` 来管理 CSS，但是不要滥用。优先使用 HTML element 来实现目的。参考 [HTML 元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML)

## CSS

1. CSS 渲染层级：Inline > Id > Class > 先后顺序。最好不要用 inline css 和 id
2. 一个 HTML element 支持多个 class
3. u 命名规范
4. 8px 规范
5. 用 `:root` 来定义 CSS 变量
6. box 模型：margin, boarder, padding
7. 用 Flex 来横置元素，参考 [Flex 教程](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) [Flex 游戏](https://flexboxfroggy.com)

## JavaScript

1. 数据类型 `Boolean, String, Numbers, null, undefine`
2. 弱类型，用 `let or const` 定义变量
3. `for of`, `while`, `for` loop
4. 用 `===` 判断基本数据类型，用 `==` 判断引用类型（`array`, `object`）
5. 用 `const f(para) => {... return ...}` 来定义函数。作为现代语言，可以用 `Higher Order Function`
6. 创建 `class className{...}` 就行，`constructor` 作为`__init__` 方法
7. array 的 `.pop(), .push(last attr)` 方法
8. [练习](https://www.jschallenger.com/javascript-practice/)
9. JavaScript Object：key: value，用逗号分隔，key 推荐不加引号
10. array 的 `.map` 和 `.filter` 方法

## React&JSX

1. `import, export` 语法
2. 两种信息存储方式：`prop` 和 `State`
3. 写组件的 `JSX`（基本上是 HTML）[HTML-to-JSX](https://transform.tools/html-to-jsx)
4. return `()` 里是 JSX，`{}` 可以解析 JS
5. 组件同样是 Nested 的结构
6. ![IPA](structure.png)
7. class 命名规范：`App-container, Nav-container`，CSS 是全局作用的
8. 使用 State 时，如 `const [s, setS] = useState(s0)`，要用 `setS` 更新 `s`，即 `setS(s+1)` 而非 `s = s+1`
9. `onClick` 要接函数作为参数，如 `<buttom onClick = {setS}>`
10. 如何决定数据作为哪一个层级的 `State`？
    - 数据只能从上级给下级
    - 下级之间不能直接传递数据
11. Trigger-Render-Commit 流程，React 如何渲染网页
    - Trigger 一般是 State 发生变化
    - Render 重新渲染组件
    - Commit 提交（vDOM => HTML DOM）
12. 组件生命周期：Mounting, updating, Unmounting，参考
    [React-Page122](https://docs.google.com/presentation/d/1A_TASDOC81vLoBSh9XyY8aFRWjoaXOWbnruVUAJO_y4/edit?slide=id.g32a634947bb_99_662#slide=id.g32a634947bb_99_662) - Mounting：组件第一次被挂载 - updating：组件 State 发生变化，被重新渲染 - Unmounting：组件被移除出 HTML DOM
13. UseEffect：
    - useState 的不足：更新 S 的时候，是更新的下一次重新渲染的 S。即在一个 local frame 中，S 是固定的。
    - 在一个 update 的生命周期中，如果我们在更新 s 之后立刻要做什么，就需要用到 useEffect Hook
    - 语法：![alt text](useStateSyntex-1.png)
14. React Virtual DOM vs DOM
15. [复习 React](weblab.is/react-guide)
