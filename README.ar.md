# tscircuit - React للدوائر

**صمّم لوحات الدوائر الإلكترونية باستخدام TypeScript وReact.**

tscircuit هي أداة مفتوحة المصدر لتصميم الإلكترونيات. صِف المكوّنات والتوصيلات في الكود، وعايِن المخطط ولوحة PCB بتقنية ثنائية وثلاثية الأبعاد، وصدّر ملفات التصنيع لطلب لوحات حقيقية.

استخدم محرّرك المفضّل وأدوات البرمجة بالذكاء الاصطناعي، أو [جرّبها في متصفحك](https://tscircuit.com/playground).

ابدأ بـ `npm install -g tscircuit`. [البدء السريع عبر CLI ←](https://docs.tscircuit.com/intro/quickstart-cli)

**اقرأ هذا بلغة أخرى:** [English](./README.md)

<div>
<a href="https://tscircuit.com/join" target="_blank">Discord</a>
·
<a href="https://tscircuit.com" target="_blank">الموقع</a>
·
<a href="https://docs.tscircuit.com" target="_blank">التوثيق</a>
·
<a href="https://blog.tscircuit.com/" target="_blank">المدونة</a>
·
<a href="https://tscircuit.com/playground" target="_blank">ساحة اللعب عبر الإنترنت</a>
·
<a href="https://docs.tscircuit.com/quickstart" target="_blank">البدء السريع</a>
·
<a href="https://github.com/tscircuit/tscircuit/issues" target="_blank">المشكلات</a>
·
<a href="https://x.com/tscircuit" target="_blank">Twitter</a>
·
<a href="https://docs.tscircuit.com/llms.txt">llms.txt</a>
·
<a href="https://share.cleanshot.com/XkJKK2ys">فيديو البدء للمساهمين</a>

</div>
<br/>

<div style="display: flex; gap: 10px">
  <a href="https://console.algora.io/org/tscircuit/bounties?status=completed">
       <img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fconsole.algora.io%2Fapi%2Fshields%2Ftscircuit%2Fbounties%3Fstatus%3Dcompleted" alt="المكافآت الممنوحة">
   </a>
   <a href="https://console.algora.io/org/tscircuit/bounties?status=open">
       <img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fconsole.algora.io%2Fapi%2Fshields%2Ftscircuit%2Fbounties%3Fstatus%3Dopen" alt="المكافآت المفتوحة">
   </a>
  <a target="_blank" href="https://tscircuit.com/join"><img src="https://img.shields.io/badge/Discord-tscircuit.com/join-%235865F2" alt="انضم إلى TSCircuit على Discord"></a>
  <a target="_blank" href="https://www.npmjs.com/package/tscircuit"><img src="https://img.shields.io/npm/v/tscircuit" alt="إصدار NPM"></a>
  <a target="_blank" href="https://github.com/tscircuit/tscircuit/stargazers"><img src="https://img.shields.io/github/stars/tscircuit/tscircuit" alt="نجوم GitHub"></a>
</div>

## أمثلة على الدوائر

من الكود إلى العتاد: استكشف المصدر والمخطط وتصميم PCB والعرض ثلاثي الأبعاد لهذه المشاريع من المجتمع.

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://tscircuit.com/imrishabh18/rp2040-motor-controller#files">
        <img src="./docs/showcase/rp2040-motor-controller.jpg" width="280" alt="متحكم محركات RP2040 USB-C مُصنَّع ومركّب على محرك خطوي" />
      </a>
      <br />
      <strong><a href="https://tscircuit.com/imrishabh18/rp2040-motor-controller#files">متحكم محركات RP2040</a></strong>
      <br />
      تحكم بمحرك USB-C · لوحة مُصنَّعة
      <br />
      من <a href="https://tscircuit.com/imrishabh18">imrishabh18</a>
    </td>
    <td align="center" width="33%">
      <a href="https://tscircuit.com/imrishabh18/nema-23-stepper-controller#3d">
        <img src="./docs/showcase/nema-23-stepper-controller.jpg" width="280" alt="عرض ثلاثي الأبعاد لـ PCB متحكم المحرك الخطوي NEMA 23 مع تجميع المحرك الكامل" />
      </a>
      <br />
      <strong><a href="https://tscircuit.com/imrishabh18/nema-23-stepper-controller#files">متحكم المحرك الخطوي NEMA 23</a></strong>
      <br />
      متحكم مركّب على المحرك · عرض ثلاثي الأبعاد
      <br />
      من <a href="https://tscircuit.com/imrishabh18">imrishabh18</a>
    </td>
    <td align="center" width="33%">
      <a href="https://tscircuit.com/MustafaMulla29/rp2040-bldc-motor-controller-new#3d">
        <img src="./docs/showcase/rp2040-bldc-motor-controller.jpg" width="280" alt="عرض ثلاثي الأبعاد لـ PCB متحكم المحرك بدون فرشاة RP2040" />
      </a>
      <br />
      <strong><a href="https://tscircuit.com/MustafaMulla29/rp2040-bldc-motor-controller-new#files">متحكم RP2040 BLDC</a></strong>
      <br />
      تحكم بمحرك بدون فرشاة · عرض ثلاثي الأبعاد
      <br />
      من <a href="https://tscircuit.com/MustafaMulla29">MustafaMulla29</a>
    </td>
  </tr>
</table>

المزيد من الأمثلة: [لوحة ESP32 Wi-Fi التطويرية](https://tscircuit.com/seveibar/wifi-test-board-1) · [تصفّح دوائر المجتمع](https://tscircuit.com)

### المخطط وتصميم PCB

يعرض [متحكم محركات RP2040](https://tscircuit.com/imrishabh18/rp2040-motor-controller#files) أيضًا شكل التصميم الحقيقي بتقنية ثنائية الأبعاد.

**المخطط:** برمجة USB، وذاكرة QSPI flash، وتغذية 3.3 فولت. اضغط على الصورة للتكبير في الرسم المتجهي.

[![مخطط متحكم محركات RP2040 يوضح برمجة USB-C وذاكرة QSPI flash وتغذية 3.3 فولت](./docs/showcase/rp2040-motor-controller-schematic.png)](./docs/showcase/rp2040-motor-controller-schematic.svg)

**تصميم PCB:** الطبقة النحاسية العليا، مع إخفاء طبعة الحرير (silkscreen) لتسهيل رؤية المسارات.

<p align="center">
  <a href="https://tscircuit.com/imrishabh18/rp2040-motor-controller#pcb">
    <img src="./docs/showcase/rp2040-motor-controller-pcb.png" width="600" alt="تصميم الطبقة النحاسية العليا لمتحكم محركات RP2040 يوضح المسارات ومساحات النحاس والوسادات والفتحات وأماكن التثبيت" />
  </a>
</p>

1. [ما هو tscircuit؟](#ما-هو-tscircuit)
2. [الأمثلة](#أمثلة-على-الدوائر)
3. [البدء](#البدء)
4. [المزيد من الميزات](#المزيد-من-الميزات)
5. [الأسئلة الشائعة](#الأسئلة-الشائعة)
6. [المشاريع الفرعية للتطوير / التنظيم](#المشاريع-الفرعية-للتطوير--التنظيم)
7. [روابط أخرى](#روابط-أخرى)

---

## ما هو tscircuit؟

تحوّل tscircuit مكوّنات TypeScript وReact إلى مخططات وتصاميم PCB ونماذج ثلاثية الأبعاد وملفات تصنيع. فبدلًا من عناصر HTML مثل `<div>`، تكتب عناصر الدوائر مثل `<chip>` و`<resistor>` و`<trace>`.

ابنِ مكوّنات دوائر قابلة لإعادة الاستخدام، وشاركها على [السجل (registry)](https://tscircuit.com)، واستخدم [أداة `tsci` الطرفية](https://github.com/tscircuit/cli) لمعاينة تصاميمك و[تصديرها للتصنيع](https://docs.tscircuit.com/guides/understanding-fabrication-files).

### كود الدائرة

يبدو مقسّم الجهد البسيط هكذا:

```tsx
export default () => (
  <board width="20mm" height="15mm">
    <resistor name="R1" resistance="10k" footprint="0805" pcbX={-3} />
    <resistor name="R2" resistance="10k" footprint="0805" pcbX={3} />
    <trace from="net.VCC" to="R1.pin1" />
    <trace from="R1.pin2" to="R2.pin1" />
    <trace from="R2.pin1" to="net.OUT" />
    <trace from="R2.pin2" to="net.GND" />
  </board>
)
```

<details>
<summary>شاهد tscircuit أثناء العمل</summary>

https://github.com/user-attachments/assets/91218278-2f00-48bf-97a2-53c7652c25e5

https://github.com/user-attachments/assets/e0fc9f05-691f-422e-816a-1854c4ffc02d

</details>

## البدء

يمكنك فعل كل ما تحتاجه مع `tscircuit` باستخدام أداة سطر الأوامر [`tsci`](https://github.com/tscircuit/cli).

```bash
npm install -g tscircuit

tsci dev
```

> افتح متصفحك على http://localhost:3020!

عدّل كود دائرتك وعايِن المخطط وتصميم PCB والنموذج ثلاثي الأبعاد أثناء عملك.

## المزيد من الميزات!

- [x] معاينة لوحات PCB والمخططات في متصفحك
- [x] استخدم أدوات TypeScript/React المعتادة
- [x] صدّر ملفات Gerbers وPick'n'Place وBOM للتصنيع
- [x] أضف [حزم السجل](https://tscircuit.com/) عبر `tsci add`
- [x] انشر الحزم الفرعية إلى السجل عبر `tsci push`
- [x] توجيه تلقائي مبسّط وقابل للتوسيع للوحات PCB
- [x] استورد بصمات المكوّنات (footprints) والمكوّنات من مواقع خارجية
- [x] أنشئ بصمات المكوّنات من نص [باستخدام الذكاء الاصطناعي](https://text-to-footprint.tscircuit.com)

## الأسئلة الشائعة

### هل tscircuit مجانية؟

tscircuit مجانية بالكامل ومفتوحة المصدر برخصة MIT

### كيف يعمل هذا؟

تستخدم tscircuit الشيء نفسه الذي تستخدمه React Native و[react-three-fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction) للعرض على الهاتف أو العرض ثلاثي الأبعاد، وذلك لرسم لوحات PCB والمخططات (وهو ما يُسمى [React Fiber](https://github.com/acdlite/react-fiber-architecture)!)

يمكنك رسم المخططات أو لوحات PCB في أي مشروع React هكذا:

```tsx
import { Schematic } from "@tscircuit/schematic-viewer"

export const MyApp = () => (
  <div>Regular web react here!</div>
  <Schematic>
   <resistor name="R1" resistance="10k" />
  </Schematic>
)
```

تحتوي tscircuit على مجموعة من الأدوات والتصديرات الإضافية في سطر الأوامر، لذا فإن استخدام `tsci dev` لتطوير الدوائر أسهل قليلًا (ويمكنك دائمًا نشرها واستيرادها لاحقًا)

### هل يمكنني تجربته في متصفحي؟

نعم! توجد [أداة ساحة لعب!](https://tscircuit.com/editor)

### هل يجب عليّ تحديد موضع كل مكوّن؟

حاليًا يجب عليك تحديد `pcbX`/`pcbY` للمكوّنات (ويمكنك التعشيش داخل `<group />` للراحة!)

نعمل على بناء ما يعادل خوارزميات التخطيط التلقائي "flex" و"CSS Grid" للوحات PCB. وأي موضع تلقائي يتم، ستتمكن من تجاوزه.

### هل التوجيه التلقائي جيد؟

نعمل على الوصول إلى خوارزمية توجيه تلقائي متقدمة تعمل عبر الويب. يمكنك متابعة تقدّم تطوير أداة التوجيه التلقائي على [autorouting.com](https://blog.autorouting.com)

### وجدت خطأً أو لديّ فكرة لميزة، ماذا أفعل؟

من فضلك [أنشئ مشكلة (issue)](https://github.com/tscircuit/tscircuit/issues)!

### كيف يمكنني المتابعة؟

- [@seveibar](https://x.com/seveibar) هو المؤلف الرئيسي، يكتب عن tscircuit وينشر [بثوثًا مباشرة للتطوير](https://www.twitch.tv/seveibar)
- [@tscircuit](https://x.com/tscircuit) لإصدارات tscircuit الرئيسية والميزات والنقاشات
- [tscircuit discord](https://discord.gg/6X3PYhtj) و[tscircuit campfire](https://tscircuit.com/community/join-redirect)

---

## المشاريع الفرعية للتطوير / التنظيم

تحتوي tscircuit على الكثير من المشاريع الفرعية المستقلة القابلة للتشغيل. هنا دليل سريع للتنقل بين جميع المشاريع الفرعية:

### المكتبات الأساسية

| المشروع                                                                      | الوصف                                                                                                    |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [tscircuit](https://github.com/tscircuit/tscircuit)                          | الحزمة الرئيسية، تجمع كل شيء في إصدار واحد                                                                |
| [@tscircuit/core](https://github.com/tscircuit/core)                         | مكتبة أصلية بـ TypeScript لبناء الدوائر (بدون React). تحوّل TypeScript إلى "صيغة circuit-json"            |
| [@tscircuit/cli](https://github.com/tscircuit/cli)                           | أداة سطر الأوامر `tsci` وبيئة التطوير لـ tscircuit                                                        |
| [@tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)       | الموقع الرئيسي وساحة اللعب وبيئة التطوير عبر الإنترنت لـ tscircuit                                         |
| [@tscircuit/schematic-viewer](https://github.com/tscircuit/schematic-viewer) | عارض المخططات                                                                                            |
| [@tscircuit/pcb-viewer](https://github.com/tscircuit/pcb-viewer)             | عارض لوحات PCB                                                                                           |
| [@tscircuit/react-fiber](https://github.com/tscircuit/react-fiber)           | روابط من builder إلى React وأنواع React                                                                   |
| [@tscircuit/routing](https://github.com/tscircuit/routing)                   | خوارزميات التوجيه لمسارات المخططات ولوحات PCB                                                            |
| [@tscircuit/autolayout](https://github.com/tscircuit/autolayout)             | خوارزميات التخطيط للمخططات                                                                               |
| [@tscircuit/footprinter](https://github.com/tscircuit/footprinter)           | لغة DSL لإنشاء بصمات المكوّنات (footprints)                                                                |
| [kicad-mod-converter](https://github.com/tscircuit/kicad-mod-converter)      | تحويل ملفات kicad_mod إلى JSON والعكس                                                                     |
| [@tscircuit/kicad-viewer](https://github.com/tscircuit/kicad-viewer)         | عرض بصمات KiCad الرسمية عبر الإنترنت                                                                      |

## روابط أخرى

- [tscircuit.com](https://tscircuit.com/) - الموقع الرسمي لـ tscircuit والسجل وساحة اللعب
- [discord](https://tscircuit.com/community/join-redirect) - انضم إلى خادم المجتمع حيث تجري جميع المحادثات الأساسية
- [@seveibar](https://x.com/seveibar) - حساب Twitter لمؤلف tscircuit مع جلسات التطوير والميزات القادمة
