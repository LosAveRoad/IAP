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
