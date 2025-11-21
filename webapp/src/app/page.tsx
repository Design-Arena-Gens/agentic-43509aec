export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 py-16 sm:px-12 lg:px-20">
        <header className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
            مذكرة مرجعية قانونية
          </span>
          <h1 className="text-3xl font-semibold leading-snug tracking-tight text-emerald-900 dark:text-emerald-200 sm:text-4xl">
            كيف نميز عملياً بين جنحة استغلال النفوذ والرشوة والمحسوبية في
            التشريع الجزائري؟
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            يوضح هذا الملخص شروط قيام كل جريمة وفق القانون 06-01 المتعلق بالوقاية
            من الفساد ومكافحته، وأحكام قانون العقوبات، مع إبراز المؤشرات العملية
            التي يعتمد عليها القاضي والمحقق للتفريق بين استغلال النفوذ من جهة،
            والرشوة أو المحاباة من جهة أخرى، خاصة في الحالات التي يغيب فيها معيار
            صريح لطبيعة النفوذ المستعمل.
          </p>
          <p className="rounded-lg border border-zinc-200 bg-white/70 px-4 py-3 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            تنبيه: يقدم هذا المحتوى معلومات عامة ولا يغني عن الاستشارة القانونية
            المتخصصة، كما يجب الرجوع دوماً إلى النصوص الرسمية المنشورة في الجريدة
            الرسمية وأحدث الاجتهادات القضائية.
          </p>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-semibold text-emerald-900 dark:text-emerald-200">
              الإطار التشريعي الوطني
            </h2>
            <ul className="space-y-4 text-base leading-relaxed">
              <li>
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                  القانون 06-01 (المواد 25 إلى 28):
                </span>{" "}
                يحدد صور الفساد التي من بينها الرشوة واستغلال النفوذ، مع تعريف
                استغلال النفوذ في{" "}
                <span className="font-semibold">المادة 26</span> باعتباره طلب أو
                قبول مزية مقابل التأثير بنفوذ حقيقي أو مفترض لدى موظف عمومي أو
                سلطة عمومية للحصول على مزية غير مستحقة.
              </li>
              <li>
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                  قانون العقوبات (خاصة المواد 126 إلى 128 مكرر):
                </span>{" "}
                يعاقب على صور الرشوة التقليدية، ويشدد العقوبتين إذا تعلق الأمر
                بموظف عمومي أو قاضٍ. تضيف{" "}
                <span className="font-semibold">المادة 128 مكرر</span> أحكاماً
                مساندة لاستغلال النفوذ عند ارتباطه بوظيفة عمومية.
              </li>
              <li>
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                  النصوص الخاصة (قانون الصفقات العمومية 15-247، وقانون المالية):
                </span>{" "}
                تجرم أعمال المحاباة أو تفضيل الأطراف دون احترام المعايير
                الموضوعية، ما يشكل سلوكاً مميزاً عن استغلال النفوذ الذي يبنى على
                عنصر النفوذ الشخصي وليس فقط على مخالفة القواعد الإجرائية.
              </li>
            </ul>
          </article>

          <article className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm dark:border-zinc-800 dark:from-zinc-900/60 dark:to-zinc-900">
            <h2 className="text-xl font-semibold text-emerald-900 dark:text-emerald-200">
              أركان جنحة استغلال النفوذ
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                تتحقق الجريمة متى اجتمعت عناصر الطلب أو القبول أو استلام مزية،
                ووجود نفوذ حقيقي أو مزعوم لدى صاحب النفوذ على موظف عمومي، مع
                ارتباط النفوذ بطلب الحصول على امتياز غير مستحق لصالح الغير.
              </p>
              <p>
                لا يشترط تحقق نتيجة التأثير فعلاً، بل يكفي الوعد باستعمال النفوذ
                مقابل المنفعة. يظل الركن المادي قائماً حتى ولو كان النفوذ متوهماً
                طالما أن الجاني أوهم الغير بقدرته على التأثير.
              </p>
              <p>
                الركن المعنوي يتجلى في القصد الجنائي العام: العلم بطبيعة النفوذ
                وبكون المزية غير مستحقة، والإرادة الحرة في المقايضة بينهما.
              </p>
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-6 text-xl font-semibold text-emerald-900 dark:text-emerald-200">
            المعايير الفارقة بين الجرائم الثلاث
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200 text-right text-sm dark:divide-zinc-700">
              <thead className="bg-emerald-100 dark:bg-emerald-900/40">
                <tr>
                  <th className="px-4 py-3 font-semibold text-emerald-900 dark:text-emerald-100">
                    العنصر محل التقييم
                  </th>
                  <th className="px-4 py-3 font-semibold text-emerald-900 dark:text-emerald-100">
                    استغلال النفوذ
                  </th>
                  <th className="px-4 py-3 font-semibold text-emerald-900 dark:text-emerald-100">
                    الرشوة
                  </th>
                  <th className="px-4 py-3 font-semibold text-emerald-900 dark:text-emerald-100">
                    المحاباة/المحاباة في الصفقات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
                <tr>
                  <td className="px-4 py-4 font-medium text-zinc-700 dark:text-zinc-200">
                    طبيعة العلاقة
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    ثلاثية: صاحب النفوذ ↔ طالب الخدمة ↔ الموظف موضوع التأثير.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    ثنائية مباشرة بين الراشي والمرتشي، وقد تشمل الوسيط.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    علاقة وظيفية داخل الإدارة أو لجنة الصفقات مع المنفعة الممنوحة
                    للمستفيد.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-medium text-zinc-700 dark:text-zinc-200">
                    موضوع المقابل
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    وعد باستعمال نفوذ حقيقي أو مزعوم للحصول على امتياز غير مستحق.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    أداء خدمة أو الامتناع عن عمل يدخل في واجبات الموظف.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    مخالفة قواعد المنافسة أو المعايير التقنية لإرساء الصفقة أو
                    اتخاذ قرار تفضيلي.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-medium text-zinc-700 dark:text-zinc-200">
                    معيار النفوذ
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    وجود صلة تسمح بالتأثير، حتى لو كانت غير رسمية، مع إبراز
                    مؤشرات موضوعية (الوظيفة، درجة القرابة، سوابق التدخل).
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    غير لازم؛ الأهم هو المخالفة المباشرة لواجبات الوظيفة.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    يستدل عليه من خرق قواعد الشفافية وتساوي الفرص في المساطر
                    الإدارية.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-medium text-zinc-700 dark:text-zinc-200">
                    النتيجة المطلوبة
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    يكفي الوعد أو التظاهر بالنفوذ؛ لا يشترط تحقق النتيجة.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    غالباً ما يُشترط حصول الموظف على الفعل أو الامتناع غير
                    المشروع.
                  </td>
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                    تتحقق بمخالفة موضوعية تفضي إلى وضع غير متكافئ.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-lg font-semibold text-emerald-900 dark:text-emerald-200">
              مؤشرات عملية لإثبات النفوذ
            </h2>
            <ul className="list-disc space-y-3 pe-5 text-base leading-relaxed text-zinc-700 marker:text-emerald-600 dark:text-zinc-300 dark:marker:text-emerald-300">
              <li>الوثائق أو الرسائل التي تُظهر تقديم الجاني نفسه كصاحب قوة تأثير.</li>
              <li>
                القرابة العائلية أو الوظيفية بالموظف المعني، خاصة إن كانت مقرونة
                بسوابق تدخل ناجحة.
              </li>
              <li>
                التسجيلات أو الشهادات التي تثبت وعداً بالتدخل أو متابعة مراحل
                المعاملة داخل الإدارة لصالح الغير.
              </li>
              <li>
                تدفق المنافع المالية أو العينية بالتزامن مع مراحل التفاوض أو بعد
                تحقيق الامتياز.
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/60">
            <h2 className="mb-4 text-lg font-semibold text-emerald-950 dark:text-emerald-100">
              خريطة القرار للتمييز السريع
            </h2>
            <ol className="space-y-3 text-base leading-relaxed text-emerald-950 dark:text-emerald-100">
              <li>
                <span className="font-semibold">تحقق من طبيعة العلاقة:</span> هل
                يوجد طرف ثالث يعرض التأثير على موظف؟ إذا نعم، اتجه للتحقيق في
                استغلال النفوذ.
              </li>
              <li>
                <span className="font-semibold">افحص مصدر السلطة:</span> هل يقوم
                الموظف محل النفوذ بفعل أو امتناع يخرق واجبه مقابل منفعة مباشرة؟
                إذا كان القبول من الموظف ذاته فالأقرب أنها رشوة.
              </li>
              <li>
                <span className="font-semibold">راجع قواعد المساطر:</span> إن كان
                الخلل في احترام مبدأ المنافسة أو الشفافية دون تبادل مزايا مالية،
                فغالباً نحن أمام محاباة أو تفضيل غير مشروع.
              </li>
              <li>
                <span className="font-semibold">قيم طبيعة النفوذ:</span> دوّن كل
                المؤشرات المادية (رتبة، علاقات، تعليمات سابقة) لإثبات أن النفوذ
                ليس افتراضاً مجرداً.
              </li>
            </ol>
          </article>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold text-emerald-900 dark:text-emerald-200">
            توصيات ختامية للممارسين
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              في ظل غياب تعريف تشريعي دقيق لطبيعة النفوذ، يعتمد القاضي على معايير
              واقعية متراكبة: صفة الجاني، محيطه، سوابق التدخل، طبيعة الملفات التي
              يسعى للتأثير فيها، وعلاقة ذلك بالمنفعة المستلمة. كلما توفرت مؤشرات
              موضوعية يؤخذ بها، ولا يُكتفى بالتصريحات المجردة.
            </p>
            <p>
              يُنصح بجمع الأدلة الرقمية (مراسلات، سجلات مكالمات) لتوثيق زعم
              النفوذ، مع مقارنة التوقيت بين استلام المزية واتخاذ القرار الإداري.
              في حال غياب الدليل على النفوذ أو ارتباط المزية مباشرة بالموظف،
              يُعاد تكييف الوقائع نحو الرشوة أو المحاباة حسب الحالة.
            </p>
            <p>
              يظل عبء الإثبات على النيابة لإظهار عنصر النفوذ أو الوعد به، بينما
              يمكن للمتهم الدفع بانتفاء الصلة أو بوجود معاملة مدنية مشروعة. لذلك
              تكتسي محاضر التحريات المالية وتتبع الحسابات أهمية خاصة في هذا
              النوع من القضايا.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
