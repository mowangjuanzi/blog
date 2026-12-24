---
outline: deep
commit-id: 40749f047e504786023457871deef9f2fa0d2ec8
---

# PHP 核心综述 #19

欢迎回到 PHP 核心综述系列，我们介绍 PHP 中的新内容和变化，并提供最近的变更提案及其周围讨论的更新。

我们上次更新已经是将近一年前了，那是因为我们觉得 PHP 核心综述相关文章已经过时，并且我们以前的格式重复且罗列了很多变化，导致帖子过长。

## 新版 PHP 核心综述系列

今天，我们尝试了一种新编排格式，摆脱了看起来像是单纯的变更日志，转而发布一篇强调 PHP 开发总体势头的帖子。这也意味着我们可能无法像在以前的帖子中那样庆祝和提及 PHP 基金会成员和其他贡献者的所有贡献。

维护一种成熟、可靠且广泛使用的编程语言，并在近 30 年内不断获得新功能和改进，需要做大量工作！维护 PHP 文档、php.net 基础设施、翻译、分类问题和安全报告、错误修复、邮件列表、审查 RFC 和打包 PHP 等等，我们有 PHP 贡献者和 PHP 基金会成员为改进 PHP 付出了巨大的努力！

虽然这些 PHP 核心综述系列可能不会经常写这些贡献，因为我们希望这些帖子保持令人兴奋和资源丰富，但我们希望向 PHP 生态系统的所有贡献者传播爱💜。

## PHP 发布周期更新

四月份时，我们投票并接受了一份 [RFC](https://wiki.php.net/rfc/release_cycle_update)，以更新我们的发布周期政策。

PHP 核心团队提供了两年的积极支持，随后只提供了一年的安全修复。我们现在有了新的发布周期，自 PHP 8.1（2021 年 11 月发布）起，所有 PHP 版本现在都获得**两年的安全修复，而不是一年**。两年的积极支持期保持不变。

此外，我们已将积极支持和终止支持日期更改为与公历年的 12 月 31 日。这使得支持和终止支持日期更加可预测。

以下是当前 PHP 版本系列的最新积极支持和 EOL 日期。与之前设定的日期不同的日期以粗体显示。

|PHP 版本|发行日期|积极维护到|EOL 日期|
|:--:|:--:|:--:|:--:|
|PHP 8.1|2021-11-25|2023-11-25|**2025-12-31**|
|PHP 8.2|2022-12-08|**2024-12-31**|**2026-12-31**|
|PHP 8.3|2023-11-23|**2025-12-31**|**2027-12-31**|
|PHP 8.4|2024-11-21|2026-12-31|2028-12-31|
|PHP 8.5|2025-11|2027-12-31|2029-12-31|


## PHP 核心开发

几天前，PHP 8.4 功能冻结。PHP 8.4 预计将于今年 11 月 21 日发布。

PHP 8.4 的第一个 RC 版本已经发布——它们尚未达到生产可用状态，但你可以通过从[源代码](https://github.com/php/php-src/tags)、使用 [Windows 二进制文件](https://windows.php.net/qa/) 或在 [Docker 容器](https://hub.docker.com/_/php/tags?name=8.4-)中试用和测试 PHP 应用程序。

### PHP 8.4 的亮点

PHP 8.4 是一个重要的版本，带来了重要的新功能、对编译依赖项和底层库的若干更新，以及相当多的弃用，废弃了旧版 PHP 中一些遗留的、不良的行为和特性。

使用各种方法，每个 PHP 版本都带来了许多性能改进和安全加强。在 PHP 8.4 中，我们继续朝着这个方向发展，进行了几项内部的小幅改进，以及 JIT 和 PHP 扩展（如 mbstring、BCMath、XML 扩展、PCRE 等）的显著改进。

此外，PHP 8.4 不再捆绑 IMAP、Pspell、OCI 和 pdo_oci 扩展。这意味着如果想继续使用它们，必须通过 PECL 安装。

### 属性挂钩和不对称可见性

PHP 8.4 最重要的特性之一是，现在可以使用[属性挂钩](https://wiki.php.net/rfc/property-hooks)，并为 get 和 set 操作分别声明[可见性](https://wiki.php.net/rfc/asymmetric-visibility-v2)。这两项特性归功于 Ilija Tovilo 和 Larry Garfield 的合作。受基金会资助 💜 的 Ilija 专注于实现；而经常贡献的 Larry 负责规范并撰写了 RFC 文本。
属性挂钩允许声明带有“挂钩”的虚拟属性，这些挂钩在属性被访问或设置时执行，并且挂钩会以当前对象作为上下文被调用，从而运行各自的逻辑。

```php
class User {
    public string $emailAddress {
		set {
			if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
				throw new ValueError('emailAddress property must be a valid email address');
			}
            $this->emailAddress = $value;
        }
	}
}

$user = new User();
$user->emailAddress = 'test@example.com'; // 允许
$user->emailAddress = 'not an email address'; // 抛出 ValueError
```

属性挂钩带来了广泛的可能性，可以减少样板代码、提高可读性，并让 PHP 类及其 API 更直观。

[属性挂钩 RFC](https://wiki.php.net/rfc/property-hooks) 也许是我们有史以来最长的 RFC，详细说明了用例和语法，例如短函数、在构造函数提升的类属性中使用挂钩、子类如何覆盖或调用父类属性挂钩，以及它们如何与 readonly、魔术方法、引用、数组等其他机制配合工作。

我们将在未来的文章中介绍更多关于属性挂钩的细节和机制。

### 不对称可见性

PHP 8.4 中另一个有用的特性是能够为 get 和 set 操作设置不同的可见性范围。这适用于希望类属性可以被_读取_、但不可被_写入_的场景。

```php
class User {
    public private(set) int $userId;

    public function __construct() {
        $this->userId = 42; // 例如从数据库值设置
    }
}

$user = new User();
echo $user->userId; // 42

$user->userId = 16; // 不允许
// 错误：无法从全局作用域修改 private(set) 属性 User::$userId
```

### 改进的 HTML5 解析器

PHP 8.4 的 DOM 扩展也获得了大规模功能更新。此前，DOM 扩展仅提供 libxml2 来解析 HTML，而它已经跟不上 HTML5。DOM 扩展现在提供了新的 `Dom\HTMLDocument` 和 `Dom\XMLDocument` 类，其中前者支持符合 HTML5 的解析。

这一领域有许多新改进，不仅包括 [HTML5 解析支持](https://wiki.php.net/rfc/domdocument_html5_parser)，还包括 [DOM 规范合规性](https://wiki.php.net/rfc/opt_in_dom_spec_compliance) 和若干小型[补充](https://wiki.php.net/rfc/dom_additions_84)（包括支持 CSS 选择器）。

### BCMath 扩展获得 `Number` 类和新函数

PHP 8.4 中的 BCMath 扩展现在提供了支持运算符重载的类！

```php
use BcMath\Number;
  
$num1 = new Number('22');  
$num2 = new Number('7'); 
$num3 = new Number('100');
  
$result = ($num1 / $num2) + $num1 - $num2;
echo $result; // 18.1428571428
```

现在，无需再使用 `bcadd`、`bcsub`、`bcdiv` 等 BCMath 函数，你可以直接使用标准运算符（`+`、`-`、`/` 等）。

新的 `BcMath\Number` 类支持运算符重载，这目前无法由用户态的 PHP 类实现，但 BCMath 扩展实现了它，因此你可以像使用普通数字一样使用它们。

`BcMath\Number` 类实现了 `Stringable` 接口，因此这些对象可以在需要字符串的地方使用（例如上面示例中配合 `echo` 使用）。此外，该类实现了所有 `bc*` 函数。例如，也可以调用 `$num->add($num2)` 或 `$num->add('5')`，它会返回一个新的 `BcMath\Number` 对象而不修改原对象，因此这些对象是不可变的。

这来自 Saki Takamachi 💜，她是我们的新 PHP 基金会成员之一。她还做了若干新改进，包括添加新的 `bcfloor`、`bcceil`、`bcround` 和 `bcdivmod` 函数。

### ……还有更多！

PHP 8.4 正在成为一个影响深远的版本，包含我们上面提到的属性挂钩和不对称可见性等特性，以及大量弃用项，包括弃用[隐式可空参数声明](https://php.watch/versions/8.4/implicitly-marking-parameter-type-nullable-deprecated)。

此外，PHP 8.4 将在服务器领域一些流行的 Linux 发行版版本（如 Ubuntu 18.04 和 RHEL/CentOS 7）到达 EOL 日期之后发布，因此我们借此机会提高了 Curl（>= 7.61.0）和 OpenSSL（>= 1.1.1）的最低依赖版本要求。PHP 8.4 的 mbstring 扩展也已更新至最新的 Unicode 字符数据库 16 版数据。

请查看冗长的 [`UPGRADING`](https://github.com/php/php-src/blob/PHP-8.4/UPGRADING) 文件以获取完整的变更列表，我们也会在即将发布的 PHP 核心综述文章中介绍重要变更。

## 正在创作什么

9 月 30 日，PHP 8.4 达到功能冻结，这意味着 PHP 8.4 的语法和特性现在已固定；PHP 8.4 将被进一步完善，首个正式版（GA）预计于 11 月 21 日发布。

### PIE：PHP 扩展安装程序

PIE 是一项新计划，最终将取代 PECL。它仍在开发中，但将能够下载、构建和安装与 PIE 兼容的扩展。

### 实时基准测试

Máté Kocsis 💜 [一直在](https://externals.io/message/116323)为 PHP 打造一个实时、全自动且可复现的[基准测试](https://github.com/kocsismate/php-version-benchmarks?tab=readme-ov-file#introduction)。它现在已投入运行（每日结果可在[这里](https://github.com/php/real-time-benchmark-data)查看）。

借助这些测试套件，我们现在拥有了关于每个 PHP 版本性能提升或下降的可靠数据。

---

## 支持 PHP 基金会

在 PHP 基金会，我们支持、推广并推进 PHP 语言的发展。我们为十位 PHP 核心开发者提供资金支持，以让他们为 PHP 项目做出贡献。你可以通过 [OpenCollective](https://opencollective.com/phpfoundation) 或 [GitHub Sponsors](https://github.com/sponsors/ThePHPF) 帮助支持 PHP 基金会。

非常感谢所有赞助商——PHP 基金会是我们大家的！

在 Twitter/X [@ThePHPF](https://twitter.com/thephpf) 或 [Mastodon](https://phpc.social/@thephpf) 上关注我们，获取基金会的最新动态。

💜️ 🐘

> PHP 综述由 **[PHP.Watch](https://php.watch)** 的 Ayesh Karunaratne 编写，PHP.Watch 是 PHP 新闻、文章、即将到来的变更等内容的来源。
