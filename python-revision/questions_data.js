const REVISION_DATA = {
  "version": 5,
  "description": "Genie Tech Python - 2 Old Parts + 3 While-Loop Sequence Parts (150 Questions)",
  "essential_questions": [
    {
      "id": "Q01",
      "concept_id": "old01_print_var",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "طباعة المتغير",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع على الشاشة لما نشغل الكود ده؟",
      "code": "cup = \"tea\"\nprint(cup)",
      "options": [
        "\"tea\"",
        "cup",
        "tea",
        "Error"
      ],
      "correct_index": 2,
      "explanation": "المتغير cup شايل جواه كلمة tea، و print(cup) بتطبع القيمة اللي جواه."
    },
    {
      "id": "Q02",
      "concept_id": "old02_quotes_vs_var",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "الفرق بين المتغير وعلامات التنصيص",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في علامات التنصيص هنا: إيه اللي هيتطبع بالظبط؟",
      "code": "x = 5\nprint(\"x\")",
      "options": [
        "5",
        "\"5\"",
        "Error",
        "x"
      ],
      "correct_index": 3,
      "explanation": "طالما x بين علامات تنصيص \"x\"، بايثون بيعتبرها حرف عادي ويطبع x مش 5."
    },
    {
      "id": "Q03",
      "concept_id": "old03_update_var",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "تحديث قيمة المتغير",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه القيمة اللي هتتطبع في النهاية؟",
      "code": "x = 5\nx = 12\nprint(x)",
      "options": [
        "5",
        "Error",
        "5 12",
        "12"
      ],
      "correct_index": 3,
      "explanation": "المتغير بيشيل آخر قيمة اتخزنت جواه وهي 12."
    },
    {
      "id": "Q04",
      "concept_id": "old04_fstring",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "الطباعة بـ f-string",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيظهر على الشاشة من تشغيل الكود ده؟",
      "code": "name = \"ali\"\nprint(f\"my name is {name}\")",
      "options": [
        "Error",
        "my name is {name}",
        "my name is ali",
        "my name is name"
      ],
      "correct_index": 2,
      "explanation": "الـ f-string بتعوض مكان {name} بالقيمة المتخزنة جواه وهي ali."
    },
    {
      "id": "Q05",
      "concept_id": "old05_data_types",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "أنواع البيانات (int, float, string)",
      "is_essential": true,
      "type": "mcq",
      "question": "الرقم 3.5 في بايثون نوعه إيه؟",
      "code": "v = 3.5",
      "options": [
        "string (نص)",
        "boolean",
        "int (رقم صحيح)",
        "float (رقم عشري)"
      ],
      "correct_index": 3,
      "explanation": "الأرقام اللي فيها علامة عشرية (بوينت) نوعها float."
    },
    {
      "id": "Q06",
      "concept_id": "old06_int_input",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "استقبال الأرقام بـ int(input())",
      "is_essential": true,
      "type": "mcq",
      "question": "ليه بنكتب int قبل input لما نطلب رقم من المستخدم؟",
      "code": "age = int(input(\"Enter your age : \"))",
      "options": [
        "عشان يمسح النص",
        "عشان يطبع الرقم",
        "عشان input لوحدها بترجع نص، و int بتحوله لرقم صحيح نحسب بيه",
        "ملهاش لازمة"
      ],
      "correct_index": 2,
      "explanation": "أمر input بيرجع نص دائماً، ودالة int() بتحوله لرقم صحيح نقدر نعمل عليه حسابات."
    },
    {
      "id": "Q07",
      "concept_id": "old07_basic_math",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "العمليات الحسابية (+, -, *)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيحسب مساحة المستطيل: النتيجة هتكون كام؟",
      "code": "length = 12\nwidth = 5\narea = length * width\nprint(area)",
      "options": [
        "125",
        "7",
        "17",
        "60"
      ],
      "correct_index": 3,
      "explanation": "علامة * للضرب: 12 * 5 = 60."
    },
    {
      "id": "Q08",
      "concept_id": "old08_floor_div",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "القسمة الصحيحة (//)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده من درس القسمة (s4p1.py): هيطبع كام؟",
      "code": "print(5 // 3)",
      "options": [
        "2",
        "0",
        "1",
        "1.666"
      ],
      "correct_index": 2,
      "explanation": "علامة // هي القسمة الصحيحة بدون كسور: 5 فيها 3 واحدة بس."
    },
    {
      "id": "Q09",
      "concept_id": "old09_modulo",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "باقي القسمة (%)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده من ملف (s4p1.py): هيطبع كام؟",
      "code": "print(5 % 3)",
      "options": [
        "0",
        "1",
        "2",
        "1.66"
      ],
      "correct_index": 2,
      "explanation": "علامة % بتحسب باقي القسمة: 5 لما نقسمها على 3 يتبقى 2."
    },
    {
      "id": "Q10",
      "concept_id": "old10_str_concat_rep",
      "part_id": "part1",
      "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
      "topic": "دمج وتكرار النصوص",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع لما نضرب نص في رقم بالشكل ده؟",
      "code": "print(\"ha\" * 3)",
      "options": [
        "ha3",
        "Error",
        "ha ha ha",
        "hahaha"
      ],
      "correct_index": 3,
      "explanation": "ضرب النص في رقم بيكرره بعدد مرات الرقم."
    },
    {
      "id": "Q11",
      "concept_id": "old11_eq_vs_assign",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "الفرق بين = و ==",
      "is_essential": true,
      "type": "mcq",
      "question": "ليه في جملة if بنكتب == بدل = واحدة؟",
      "code": "if chips == \"cheese\":\n    print(\"buy chips\")",
      "options": [
        "مفيش فرق",
        "عشان السرعة",
        "عشان تطبع",
        "لأن == بتقارن وتفحص التساوي، بينما = بتخزن قيمة في المتغير"
      ],
      "correct_index": 3,
      "explanation": "علامة = للتخزين، أما == فهي للمقارنة والتأكد من التساوي."
    },
    {
      "id": "Q12",
      "concept_id": "old12_if_age",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "شرط أكبر من (>)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده من ملف (s5p1.py): هيطبع إيه؟",
      "code": "age = 20\nif age > 18:\n    print(\"allowed\")\nelse:\n    print(\"not allowed\")",
      "options": [
        "20",
        "allowed",
        "Error",
        "not allowed"
      ],
      "correct_index": 1,
      "explanation": "20 أكبر من 18 فالشرط صحيح وهيُطبع allowed."
    },
    {
      "id": "Q13",
      "concept_id": "old13_if_le",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "شرط أصغر من أو يساوي (<=)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود (review.py): لو سعر الشيبسي 10، هيطبع إيه؟",
      "code": "price_chips = 10\nif price_chips <= 10:\n    print(\"its small size\")\nelse:\n    print(\"its large size\")",
      "options": [
        "Error",
        "10",
        "its small size",
        "its large size"
      ],
      "correct_index": 2,
      "explanation": "10 أصغر من أو تساوي 10 فالشرط تحقق."
    },
    {
      "id": "Q14",
      "concept_id": "old14_else_rule",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "قواعد قسم else",
      "is_essential": true,
      "type": "mcq",
      "question": "قسم else بيتنفذ إمتى؟",
      "code": "if condition:\n    print(\"A\")\nelse:\n    print(\"B\")",
      "options": [
        "قبل الـ if",
        "دايماً في كل الحالات",
        "مش بيتنفذ أبداً",
        "فقط لما شرط الـ if يكون غلط (False)"
      ],
      "correct_index": 3,
      "explanation": "قسم else هو البديل لما شرط if ميتحققش."
    },
    {
      "id": "Q15",
      "concept_id": "old15_str_if",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "مقارنة النصوص في if",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود (s5p2.py): لو المستخدم كتب cheese، هيطبع إيه؟",
      "code": "chips = \"cheese\"\nif chips == \"cheese\":\n    print(\"buy chips\")\nelse:\n    print(\"go home\")",
      "options": [
        "cheese",
        "Error",
        "buy chips",
        "go home"
      ],
      "correct_index": 2,
      "explanation": "النصين متطابقين تماماً فبيطبع buy chips."
    },
    {
      "id": "Q16",
      "concept_id": "old16_password",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "فحص كلمة المرور (s5p3.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الباسوورد (s5p3.py): لو كتبنا 0000، هيطبع إيه؟",
      "code": "password = \"0000\"\nif password == \"1234abc\":\n    print(\"Correct password\")\nelse:\n    print(\"wrong password\")",
      "options": [
        "wrong password",
        "Correct password",
        "Error",
        "0000"
      ],
      "correct_index": 0,
      "explanation": "0000 لا يساوي 1234abc، فبيروح لـ else ويطبع wrong password."
    },
    {
      "id": "Q17",
      "concept_id": "old17_elif_meaning",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "معنى elif",
      "is_essential": true,
      "type": "mcq",
      "question": "كلمة elif في بايثون اختصار لإيه ومعناها إيه؟",
      "code": "",
      "options": [
        "نوع متغير",
        "أمر خروج",
        "else if (لو الشرط اللي فات متحققش، افحص الشرط ده)",
        "else فقط"
      ],
      "correct_index": 2,
      "explanation": "elif هي اختصار else if لفحص شروط بديلة متعددة."
    },
    {
      "id": "Q18",
      "concept_id": "old18_grades",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "كود الدرجات (s6p3.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الدرجات: لو الطالب جاب 85، هيطبع إيه؟",
      "code": "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"F\")",
      "options": [
        "Error",
        "A",
        "B",
        "F"
      ],
      "correct_index": 2,
      "explanation": "85 مش >= 90، لكنها >= 80، فبيطبع B."
    },
    {
      "id": "Q19",
      "concept_id": "old19_chips_elif",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "كود النكهات (s6p2.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود (s6p2.py): لو chips = \"kebab\"، هيطبع إيه؟",
      "code": "chips = \"kebab\"\nif chips == \"cheese\":\n    print(\"buy cheese\")\nelif chips == \"kebab\":\n    print(\"buy kebab\")\nelse:\n    print(\"go home\")",
      "options": [
        "Error",
        "go home",
        "buy kebab",
        "buy cheese"
      ],
      "correct_index": 2,
      "explanation": "chips بتساوي kebab فطابق شرط الـ elif."
    },
    {
      "id": "Q20",
      "concept_id": "old20_indentation",
      "part_id": "part2",
      "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
      "topic": "المسافة البادئة (Indentation)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه فايدة المسافة اللي بنسيبها قبل print تحت الـ if؟",
      "code": "if age > 18:\n    print(\"allowed\")",
      "options": [
        "شكل جمالي بس",
        "ملهاش لازمة",
        "بتطبع مسافة",
        "بتعرف بايثون إن السطر ده جوه الـ if ومش هيتنفذ إلا لو الشرط صح"
      ],
      "correct_index": 3,
      "explanation": "المسافة البادئة (Indentation) هي اللي بتحدد البلوك التابع للشرط."
    },
    {
      "id": "Q21",
      "concept_id": "w01_seq_0_to_5",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة من 0 إلى 5",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 0\nwhile x <= 5:\n    print(x)\n    x = x + 1",
      "options": [
        "1, 2, 3, 4, 5",
        "0, 1, 2, 3, 4, 5",
        "0, 5",
        "0, 1, 2, 3, 4"
      ],
      "correct_index": 1,
      "explanation": "x بيبدأ من 0، والشرط <= 5 بيخليه يطبع لحد 5."
    },
    {
      "id": "Q22",
      "concept_id": "w02_lt_vs_le",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "الفرق بين < و <= في المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في علامة < هنا: إيه آخر رقم هيتطبع؟",
      "code": "x = 1\nwhile x < 5:\n    print(x)\n    x = x + 1",
      "options": [
        "3",
        "6",
        "5",
        "4"
      ],
      "correct_index": 3,
      "explanation": "x < 5 يعني أصغر من 5 فقط، فـ 5 مش هتدخل اللوب."
    },
    {
      "id": "Q23",
      "concept_id": "w03_even_seq",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة الأعداد الزوجية",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه المتسلسلة اللي هتتطبع من الكود ده؟",
      "code": "x = 0\nwhile x <= 8:\n    print(x)\n    x = x + 2",
      "options": [
        "2, 4, 6, 8, 10",
        "0, 4, 8",
        "0, 2, 4, 6, 8",
        "0, 1, 2, 3, 4"
      ],
      "correct_index": 2,
      "explanation": "بنبدأ بـ 0 ونزود 2 كل لفة: 0, 2, 4, 6, 8."
    },
    {
      "id": "Q24",
      "concept_id": "w04_odd_seq",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة الأعداد الفردية",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع هنا؟",
      "code": "x = 1\nwhile x <= 7:\n    print(x)\n    x = x + 2",
      "options": [
        "2, 4, 6",
        "1, 3, 5",
        "1, 3, 5, 7",
        "1, 2, 3, 4, 5, 6, 7"
      ],
      "correct_index": 2,
      "explanation": "البداية بـ 1 والزيادة بـ 2 بتطلع الأعداد الفردية."
    },
    {
      "id": "Q25",
      "concept_id": "w05_after_loop_s3p3",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "قيمة المتغير بعد اللوب (s3p3.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "لاحظ print(x) الأخيرة بره اللوب! هتطبع كام؟",
      "code": "x = 0\nwhile x <= 10:\n    print(x)\n    x = x + 1\nprint(x)",
      "options": [
        "10",
        "11",
        "0",
        "9"
      ],
      "correct_index": 1,
      "explanation": "آخر قيمة اتطبعت جوه اللوب 10، زادت 1 بقت 11 فكسرت الشرط واتطبعت بره اللوب."
    },
    {
      "id": "Q26",
      "concept_id": "w06_order_inc_print",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "ترتيب الزيادة قبل الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز: الزيادة x = x + 1 مكتوبة قبل print(x)! إيه اللي هيتطبع؟",
      "code": "x = 0\nwhile x < 3:\n    x = x + 1\n    print(x)",
      "options": [
        "0, 1, 2, 3",
        "1, 2, 3",
        "0, 1, 2",
        "1, 2"
      ],
      "correct_index": 1,
      "explanation": "لما x=0 بتزيد الأول تبقى 1 وبعدين تتطبع 1، لحد ما توصل 3."
    },
    {
      "id": "Q27",
      "concept_id": "w07_countdown",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة العد التنازلي (-)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من كود العد التنازلي ده؟",
      "code": "x = 5\nwhile x >= 1:\n    print(x)\n    x = x - 1",
      "options": [
        "5, 0",
        "5, 4, 3, 2",
        "5, 4, 3, 2, 1",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 2,
      "explanation": "بنبدأ من 5 وبننقص 1 كل لفة لحد 1."
    },
    {
      "id": "Q28",
      "concept_id": "w08_mul_2_s3p4",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة المضاعفة (s3p4.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الحصة (s3p4.py): إيه الأرقام اللي هتتطبع؟",
      "code": "x = 1\nwhile x <= 16:\n    print(x)\n    x = x * 2",
      "options": [
        "2, 4, 6, 8, 16",
        "1, 2, 3, 4, 5",
        "1, 2, 4, 8, 16",
        "1, 4, 16"
      ],
      "correct_index": 2,
      "explanation": "بنضرب في 2 في كل لفة: 1 -> 2 -> 4 -> 8 -> 16."
    },
    {
      "id": "Q29",
      "concept_id": "w09_mul_3_10",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة الضرب في 3",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 27:\n    print(x)\n    x = x * 3",
      "options": [
        "1, 3, 9, 27",
        "1, 3, 6, 12",
        "1, 4, 7, 10",
        "3, 6, 9, 27"
      ],
      "correct_index": 0,
      "explanation": "1 * 3 = 3، 3 * 3 = 9، 9 * 3 = 27."
    },
    {
      "id": "Q30",
      "concept_id": "w10_div_2_seq",
      "part_id": "part3",
      "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
      "topic": "متسلسلة القسمة الصحيحة على 2",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من الكود ده؟",
      "code": "x = 16\nwhile x >= 1:\n    print(x)\n    x = x // 2",
      "options": [
        "16, 14, 12, 10",
        "16, 8, 4, 2, 1",
        "8, 4, 2, 1",
        "16, 8, 4, 2"
      ],
      "correct_index": 1,
      "explanation": "بنقسم صحيح على 2: 16 -> 8 -> 4 -> 2 -> 1، وبعدين 1 // 2 = 0 فتقف."
    },
    {
      "id": "Q31",
      "concept_id": "w11_sum_1_to_3",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "مجموع المتسلسلة (1 إلى 3)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيجمع الأرقام من 1 لـ 3 في s: هيطبع كام في الآخر؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + x\n    x = x + 1\nprint(s)",
      "options": [
        "1",
        "3",
        "4",
        "6"
      ],
      "correct_index": 3,
      "explanation": "1 + 2 + 3 = 6."
    },
    {
      "id": "Q32",
      "concept_id": "w12_sum_const_s2p1",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "تجميع قيمة ثابتة (مثل s2p1.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا بنزود 5 على s في كل لفة واللوب شغالة 3 مرات: الناتج كام؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + 5\n    x = x + 1\nprint(s)",
      "options": [
        "15",
        "5",
        "3",
        "8"
      ],
      "correct_index": 0,
      "explanation": "5 + 5 + 5 = 15."
    },
    {
      "id": "Q33",
      "concept_id": "w13_trace_s_inside",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "تتبع الطباعة داخل وخارج اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا print(s) جوه اللوب! إيه الأرقام اللي هتتطبع بالترتيب؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + x\n    print(s)\n    x = x + 1",
      "options": [
        "1, 3, 6",
        "6 فقط",
        "1, 2, 3",
        "0, 1, 3"
      ],
      "correct_index": 0,
      "explanation": "اللفة 1: s=1، اللفة 2: s=3، اللفة 3: s=6."
    },
    {
      "id": "Q34",
      "concept_id": "w14_prod_and_count",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "حاصل ضرب المتسلسلة (p = p * x)",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا بنضرب الأرقام من 1 لـ 3 في بعض: الناتج كام؟",
      "code": "p = 1\nx = 1\nwhile x <= 3:\n    p = p * x\n    x = x + 1\nprint(p)",
      "options": [
        "6",
        "3",
        "1",
        "9"
      ],
      "correct_index": 0,
      "explanation": "1 * 1 = 1، 1 * 2 = 2، 2 * 3 = 6."
    },
    {
      "id": "Q35",
      "concept_id": "w15_break_before",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "أمر break قبل الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 10:\n    if x == 4:\n        break\n    print(x)\n    x = x + 1",
      "options": [
        "4 فقط",
        "1, 2, 3, 4",
        "1, 2, 3",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 2,
      "explanation": "عند x=4 بتتنفذ break وتوقف اللوب قبل print(x)."
    },
    {
      "id": "Q36",
      "concept_id": "w16_break_after",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "أمر break بعد الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في مكان print(x) هنا (قبل break): إيه اللي هيتطبع؟",
      "code": "x = 1\nwhile x <= 10:\n    print(x)\n    if x == 4:\n        break\n    x = x + 1",
      "options": [
        "4 فقط",
        "1, 2, 3, 4",
        "1, 2, 3",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 1,
      "explanation": "بيطبع 4 الأول وبعدين يتحقق الشرط ويخرج."
    },
    {
      "id": "Q37",
      "concept_id": "w17_while_1_gt_0",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "الشرط الدائم while 1 > 0: (s2p2.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيجمع 1 + 2 + 3 + ... ويقف لما s >= 6. هيطبع كام؟",
      "code": "s = 0\nx = 1\nwhile 1 > 0:\n    s = s + x\n    if s >= 6:\n        break\n    x = x + 1\nprint(s)",
      "options": [
        "3",
        "1",
        "6",
        "10"
      ],
      "correct_index": 2,
      "explanation": "1 + 2 + 3 = 6، وعندها s >= 6 تتحقق وتنفذ break."
    },
    {
      "id": "Q38",
      "concept_id": "w18_filter_even_odd",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "فلترة الأعداد الزوجية في المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 6:\n    if x % 2 == 0:\n        print(x)\n    x = x + 1",
      "options": [
        "1, 3, 5",
        "2, 4, 6",
        "0, 2, 4",
        "1, 2, 3, 4, 5, 6"
      ],
      "correct_index": 1,
      "explanation": "الشرط x % 2 == 0 بيعدي الأعداد الزوجية فقط."
    },
    {
      "id": "Q39",
      "concept_id": "w19_special_if_seq",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "شرط خاص وسط المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع على الشاشة من الكود ده؟",
      "code": "x = 1\nwhile x <= 3:\n    if x == 2:\n        print(\"two\")\n    else:\n        print(x)\n    x = x + 1",
      "options": [
        "two فقط",
        "1, two, 3",
        "1, 2, two, 3",
        "1, 2, 3"
      ],
      "correct_index": 1,
      "explanation": "عند 1 و 3 بيطبع الرقم، وعند 2 بيطبع كلمة two."
    },
    {
      "id": "Q40",
      "concept_id": "w20_indent_bug",
      "part_id": "part4",
      "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
      "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
      "is_essential": true,
      "type": "mcq",
      "question": "بص على المسافات هنا: x = x + 1 محطوطة جوه الـ if! إيه اللي هيحصل؟",
      "code": "x = 1\nwhile x <= 5:\n    if x == 3:\n        x = x + 1\n    print(x)",
      "options": [
        "اللوب هتعلق عند 1 وتفضل تطبع 1 للأبد لأن x مش هتزيد",
        "هيطبع 3 فقط",
        "هيقف عند 3",
        "هيطبع 1, 2, 3, 4, 5"
      ],
      "correct_index": 0,
      "explanation": "بما أن x=1 مش بتساوي 3، سطر الزيادة مش هيتنفذ أبداً فتعلق اللوب!"
    },
    {
      "id": "Q41",
      "concept_id": "w21_typo_while",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "تصحيح كلمة while",
      "is_essential": true,
      "type": "typing",
      "question": "السطر ده فيه خطأ إملائي في كلمة التكرار. اكتب الكلمة الصحيحة فقط في المربع:",
      "code": "whle x <= 5:\n    print(x)\n    x = x + 1",
      "target_word": "while",
      "accepted_answers": [
        "while"
      ],
      "explanation": "كلمة التكرار الصحيحة في بايثون تكتب while (w-h-i-l-e)."
    },
    {
      "id": "Q42",
      "concept_id": "w22_missing_colon",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "الرمز الناقص في نهاية while",
      "is_essential": true,
      "type": "typing",
      "question": "السطر ده ناقص رمز مهم في نهايته عشان اللوب تشتغل. اكتب الرمز الناقص فقط:",
      "code": "while x <= 10\n    print(x)\n    x = x + 1",
      "target_word": ":",
      "accepted_answers": [
        ":",
        "colon"
      ],
      "explanation": "كل جملة while أو if أو else في بايثون لازم تنتهي بعلامة النقطتين (:)."
    },
    {
      "id": "Q43",
      "concept_id": "w23_step_missing_2",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "إكمال خطوة المتسلسلة الزوجية",
      "is_essential": true,
      "type": "typing",
      "question": "عايزين نطبع المتسلسلة: 2, 4, 6, 8 — اكتب الرقم الناقص مكان (__) فقط:",
      "code": "x = 2\nwhile x <= 8:\n    print(x)\n    x = x + __",
      "target_word": "2",
      "accepted_answers": [
        "2"
      ],
      "explanation": "المتسلسلة بتزيد بمقدار 2 كل مرة."
    },
    {
      "id": "Q44",
      "concept_id": "w24_mul_operator",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "إكمال علامة الضرب في المتسلسلة",
      "is_essential": true,
      "type": "typing",
      "question": "للمتسلسلة 1, 2, 4, 8, 16 — اكتب الرمز الرياضي الناقص مكان (__) فقط:",
      "code": "x = 1\nwhile x <= 16:\n    print(x)\n    x = x __ 2",
      "target_word": "*",
      "accepted_answers": [
        "*"
      ],
      "explanation": "المتسلسلة بتضرب في 2 كل مرة، وعلامة الضرب في بايثون هي النجمة (*)."
    },
    {
      "id": "Q45",
      "concept_id": "w25_sub_operator",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "إكمال علامة الطرح في العد التنازلي",
      "is_essential": true,
      "type": "typing",
      "question": "لعمل عد تنازلي 5, 4, 3, 2, 1 — اكتب الرمز الناقص مكان (__) فقط:",
      "code": "x = 5\nwhile x >= 1:\n    print(x)\n    x = x __ 1",
      "target_word": "-",
      "accepted_answers": [
        "-"
      ],
      "explanation": "في العد التنازلي بننقص 1 كل مرة باستخدام علامة الطرح (-)."
    },
    {
      "id": "Q46",
      "concept_id": "w26_typo_break",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "تصحيح كلمة break",
      "is_essential": true,
      "type": "typing",
      "question": "الكود ده فيه خطأ إملائي في أمر إيقاف المتسلسلة. اكتب الكلمة الصحيحة فقط:",
      "code": "if x == 5:\n    brek # خطأ إملائي!",
      "target_word": "break",
      "accepted_answers": [
        "break"
      ],
      "explanation": "الكلمة الصحيحة لإيقاف اللوب هي break (b-r-e-a-k)."
    },
    {
      "id": "Q47",
      "concept_id": "w27_cond_ge_countdown",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "كتابة علامة الشرط للعد التنازلي",
      "is_essential": true,
      "type": "typing",
      "question": "عايزين نطبع من 10 لـ 1 شاملة الرقم 1. اكتب علامة المقارنة الناقصة (__) فقط:",
      "code": "x = 10\nwhile x __ 1:\n    print(x)\n    x = x - 1",
      "target_word": ">=",
      "accepted_answers": [
        ">="
      ],
      "explanation": "طول ما x أكبر من أو تساوي 1 (>=) اللوب هتفضل شغالة وتطبع لحد 1."
    },
    {
      "id": "Q48",
      "concept_id": "w28_typo_print_input",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "تصحيح كلمة print (القديم)",
      "is_essential": true,
      "type": "typing",
      "question": "السطر ده فيه خطأ إملائي في أمر الطباعة. اكتب الكلمة الصحيحة فقط:",
      "code": "prnt(\"Hello\") # خطأ إملائي!",
      "target_word": "print",
      "accepted_answers": [
        "print",
        "print()"
      ],
      "explanation": "أمر الطباعة الصحيح يكتب print بحرف i."
    },
    {
      "id": "Q49",
      "concept_id": "w29_missing_inc_line",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "اكتشاف السطر الناقص في المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده هيفضل يطبع 1 للأبد! إيه السطر اللي نسيناه جوه اللوب؟",
      "code": "x = 1\nwhile x <= 5:\n    print(x)",
      "options": [
        "print(5)",
        "while x == 5:",
        "x = x + 1",
        "x = 5"
      ],
      "correct_index": 2,
      "explanation": "بدون x = x + 1 قيمة x هتفضل 1 للأبد واللوب مش هتقف."
    },
    {
      "id": "Q50",
      "concept_id": "w30_wrong_dir_countdown",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
      "topic": "خطأ اتجاه العداد في العد التنازلي",
      "is_essential": true,
      "type": "mcq",
      "question": "المبرمج عايز يعد تنازلي من 10 لـ 1، بس كتب x = x + 1 بالخطأ! إيه اللي هيحصل؟",
      "code": "x = 10\nwhile x >= 1:\n    print(x)\n    x = x + 1",
      "options": [
        "هتطبع 1 فقط",
        "هتعد من 10 لـ 1 عادي",
        "x هتزيد للأبد والشرط هيفضل صح ومش هتقف",
        "هتقف عند 10"
      ],
      "correct_index": 2,
      "explanation": "طالما x بتزيد، هتفضل أكبر من 1 للأبد! الصح x = x - 1."
    }
  ],
  "adaptive_bank": {
    "old01_print_var": [
      {
        "id": "Q01_alt1",
        "concept_id": "old01_print_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "طباعة المتغير",
        "is_essential": true,
        "type": "mcq",
        "question": "الكود ده هيطبع إيه على الشاشة؟",
        "code": "name = \"ali\"\nprint(name)",
        "options": [
          "name",
          "\"ali\"",
          "ali",
          "Error"
        ],
        "correct_index": 2,
        "explanation": "المتغير name شايل ali، و print(name) بتطبع محتوى المتغير."
      },
      {
        "id": "Q01_alt2",
        "concept_id": "old01_print_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "طباعة المتغير",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه اللي هيتطبع لما نشغل السطر ده؟",
        "code": "print(\"Welcome kareem\")",
        "options": [
          "\"Welcome kareem\"",
          "kareem",
          "Error",
          "Welcome kareem"
        ],
        "correct_index": 3,
        "explanation": "النص اللي بين علامات التنصيص بيتطبع زي ما هو بدون العلامات."
      }
    ],
    "old02_quotes_vs_var": [
      {
        "id": "Q02_alt1",
        "concept_id": "old02_quotes_vs_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "الفرق بين المتغير وعلامات التنصيص",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نطبع الرقم 5 اللي جوه x، نكتب إيه؟",
        "code": "x = 5",
        "options": [
          "print(x)",
          "Print(5)",
          "print(\"x\")",
          "print(x = 5)"
        ],
        "correct_index": 0,
        "explanation": "بنكتب اسم المتغير من غير علامات تنصيص: print(x)."
      },
      {
        "id": "Q02_alt2",
        "concept_id": "old02_quotes_vs_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "الفرق بين المتغير وعلامات التنصيص",
        "is_essential": true,
        "type": "mcq",
        "question": "الكود ده هيطبع إيه؟",
        "code": "cup = \"tea\"\nprint(\"cup\")",
        "options": [
          "tea",
          "Error",
          "\"tea\"",
          "cup"
        ],
        "correct_index": 3,
        "explanation": "علامات التنصيص بتخليه يطبع الكلمة cup حرفياً."
      }
    ],
    "old03_update_var": [
      {
        "id": "Q03_alt1",
        "concept_id": "old03_update_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "تحديث قيمة المتغير",
        "is_essential": true,
        "type": "mcq",
        "question": "الكود ده هيطبع كام؟",
        "code": "score = 10\nscore = 25\nprint(score)",
        "options": [
          "10",
          "Error",
          "35",
          "25"
        ],
        "correct_index": 3,
        "explanation": "القيمة الجديدة 25 مسحت القيمة القديمة 10."
      },
      {
        "id": "Q03_alt2",
        "concept_id": "old03_update_var",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "تحديث قيمة المتغير",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا a = 1 وبعدها a = 3، قيمة a تبقى كام؟",
        "code": "",
        "options": [
          "4",
          "3",
          "13",
          "1"
        ],
        "correct_index": 1,
        "explanation": "آخر قيمة هي 3."
      }
    ],
    "old04_fstring": [
      {
        "id": "Q04_alt1",
        "concept_id": "old04_fstring",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "الطباعة بـ f-string",
        "is_essential": true,
        "type": "mcq",
        "question": "الكود ده هيطبع إيه؟",
        "code": "age = 12\nprint(f\"age is {age}\")",
        "options": [
          "age is 12",
          "12",
          "age is {age}",
          "age is age"
        ],
        "correct_index": 0,
        "explanation": "القوسين {age} بيتعوض مكانهم بالرقم 12."
      },
      {
        "id": "Q04_alt2",
        "concept_id": "old04_fstring",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "الطباعة بـ f-string",
        "is_essential": true,
        "type": "mcq",
        "question": "حرف f بيتكتب فين في الـ f-string؟",
        "code": "",
        "options": [
          "قبل علامة التنصيص الأولى: print(f\"...\")",
          "بعد علامات التنصيص",
          "جوه الأقواس {}",
          "في آخر السطر"
        ],
        "correct_index": 0,
        "explanation": "حرف f بيتحط قبل علامة التنصيص مباشرة."
      }
    ],
    "old05_data_types": [
      {
        "id": "Q05_alt1",
        "concept_id": "old05_data_types",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "أنواع البيانات (int, float, string)",
        "is_essential": true,
        "type": "mcq",
        "question": "القيمة \"mostafa\" نوعها إيه في بايثون؟",
        "code": "x = \"mostafa\"",
        "options": [
          "int (رقم صحيح)",
          "string (نص)",
          "Error",
          "float (رقم عشري)"
        ],
        "correct_index": 1,
        "explanation": "أي كلام بين علامات تنصيص هو نص string."
      },
      {
        "id": "Q05_alt2",
        "concept_id": "old05_data_types",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "أنواع البيانات (int, float, string)",
        "is_essential": true,
        "type": "mcq",
        "question": "الرقم 12 نوعه إيه في بايثون؟",
        "code": "age = 12",
        "options": [
          "قائمة",
          "float (رقم عشري)",
          "string (نص)",
          "int (رقم صحيح)"
        ],
        "correct_index": 3,
        "explanation": "الأرقام الصحيحة بدون كسور نوعها int."
      }
    ],
    "old06_int_input": [
      {
        "id": "Q06_alt1",
        "concept_id": "old06_int_input",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "استقبال الأرقام بـ int(input())",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر الصح لاستقبال رقم صحيح من المستخدم هو:",
        "code": "",
        "options": [
          "x = input(int(\"Enter number: \"))",
          "x = int()",
          "x = input()",
          "x = int(input(\"Enter number: \"))"
        ],
        "correct_index": 3,
        "explanation": "بنكتب int بره وجواها input: int(input(...))."
      },
      {
        "id": "Q06_alt2",
        "concept_id": "old06_int_input",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "استقبال الأرقام بـ int(input())",
        "is_essential": true,
        "type": "mcq",
        "question": "دالة input() لوحدها بدون int() بتطلع بيانات نوعها إيه؟",
        "code": "",
        "options": [
          "int (رقم صحيح)",
          "string (نص)",
          "قائمة",
          "float (رقم عشري)"
        ],
        "correct_index": 1,
        "explanation": "أي مدخل من input لوحدها بيكون string."
      }
    ],
    "old07_basic_math": [
      {
        "id": "Q07_alt1",
        "concept_id": "old07_basic_math",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "العمليات الحسابية (+, -, *)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو age = 14، الكود ده هيطبع كام؟",
        "code": "age = 14\nb = 2026 - age\nprint(b)",
        "options": [
          "2014",
          "2012",
          "2040",
          "2026"
        ],
        "correct_index": 1,
        "explanation": "2026 - 14 = 2012."
      },
      {
        "id": "Q07_alt2",
        "concept_id": "old07_basic_math",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "العمليات الحسابية (+, -, *)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 10 و y = 5، ناتج print(x + y) كام؟",
        "code": "",
        "options": [
          "50",
          "15",
          "5",
          "105"
        ],
        "correct_index": 1,
        "explanation": "10 + 5 = 15."
      }
    ],
    "old08_floor_div": [
      {
        "id": "Q08_alt1",
        "concept_id": "old08_floor_div",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "القسمة الصحيحة (//)",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج print(7 // 2) كام؟",
        "code": "",
        "options": [
          "3",
          "3.5",
          "4",
          "1"
        ],
        "correct_index": 0,
        "explanation": "7 على 2 = 3.5، والقسمة الصحيحة // بتاخد 3 فقط."
      },
      {
        "id": "Q08_alt2",
        "concept_id": "old08_floor_div",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "القسمة الصحيحة (//)",
        "is_essential": true,
        "type": "mcq",
        "question": "لما نقسم print(10 / 5) بشرطة واحدة /، النتيجة بتطلع:",
        "code": "",
        "options": [
          "0.5",
          "2.0 (رقم عشري float)",
          "2 فقط",
          "50"
        ],
        "correct_index": 1,
        "explanation": "القسمة العادية / بتطلع النتيجة بكسر عشري دائماً (2.0)."
      }
    ],
    "old09_modulo": [
      {
        "id": "Q09_alt1",
        "concept_id": "old09_modulo",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "باقي القسمة (%)",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج print(6 % 3) كام؟",
        "code": "",
        "options": [
          "2",
          "3",
          "0",
          "1"
        ],
        "correct_index": 2,
        "explanation": "6 بتقبل القسمة على 3 بدون باقي، فالباقي 0."
      },
      {
        "id": "Q09_alt2",
        "concept_id": "old09_modulo",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "باقي القسمة (%)",
        "is_essential": true,
        "type": "mcq",
        "question": "وظيفة علامة % في بايثون هي:",
        "code": "",
        "options": [
          "النسبة المئوية",
          "الطرح",
          "حساب باقي القسمة",
          "الضرب"
        ],
        "correct_index": 2,
        "explanation": "علامة % تحسب باقي القسمة (Modulo)."
      }
    ],
    "old10_str_concat_rep": [
      {
        "id": "Q10_alt1",
        "concept_id": "old10_str_concat_rep",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "دمج وتكرار النصوص",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج \"super\" + \"hero\" في بايثون هو:",
        "code": "",
        "options": [
          "Error",
          "super hero",
          "super+hero",
          "superhero"
        ],
        "correct_index": 3,
        "explanation": "علامة + بين النصوص بتدمجهم مع بعض."
      },
      {
        "id": "Q10_alt2",
        "concept_id": "old10_str_concat_rep",
        "part_id": "part1",
        "part_title": "الجزء 1: المتغيرات والطباعة والإدخال والعمليات الحسابية",
        "topic": "دمج وتكرار النصوص",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج \"5\" + \"3\" (بين علامات تنصيص) هو:",
        "code": "",
        "options": [
          "8",
          "15",
          "Error",
          "\"53\""
        ],
        "correct_index": 3,
        "explanation": "طالما بين علامات تنصيص فهما نصوص، وعلامة + هتلزقهم في بعض."
      }
    ],
    "old11_eq_vs_assign": [
      {
        "id": "Q11_alt1",
        "concept_id": "old11_eq_vs_assign",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "الفرق بين = و ==",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر الصح لمقارنة هل x تساوي 10 هو:",
        "code": "",
        "options": [
          "if x == 10:",
          "if x = 10:",
          "if x is 10 =",
          "if x === 10:"
        ],
        "correct_index": 0,
        "explanation": "المقارنة في الـ if تستخدم ==."
      },
      {
        "id": "Q11_alt2",
        "concept_id": "old11_eq_vs_assign",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "الفرق بين = و ==",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر x = 10 بيعمل إيه؟",
        "code": "",
        "options": [
          "بيخزن 10 جوه x",
          "بيقارن هل x تساوي 10",
          "بيطبع 10",
          "بيعمل خطأ"
        ],
        "correct_index": 0,
        "explanation": "علامة = الواحدة تخزن القيمة في المتغير."
      }
    ],
    "old12_if_age": [
      {
        "id": "Q12_alt1",
        "concept_id": "old12_if_age",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "شرط أكبر من (>)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا age وخليناها 15 في نفس الكود، هيطبع إيه؟",
        "code": "",
        "options": [
          "not allowed",
          "allowed",
          "15",
          "Error"
        ],
        "correct_index": 0,
        "explanation": "15 مش أكبر من 18، فبيروح لـ else ويطبع not allowed."
      },
      {
        "id": "Q12_alt2",
        "concept_id": "old12_if_age",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "شرط أكبر من (>)",
        "is_essential": true,
        "type": "mcq",
        "question": "علامة > معناها إيه؟",
        "code": "",
        "options": [
          "أصغر من",
          "أكبر من",
          "لا يساوي",
          "يساوي"
        ],
        "correct_index": 1,
        "explanation": "علامة > معناها أكبر من."
      }
    ],
    "old13_if_le": [
      {
        "id": "Q13_alt1",
        "concept_id": "old13_if_le",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "شرط أصغر من أو يساوي (<=)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو السعر بقى 20، الكود هيطبع إيه؟",
        "code": "",
        "options": [
          "Error",
          "its small size",
          "its large size",
          "20"
        ],
        "correct_index": 2,
        "explanation": "20 أكبر من 10 فبينفذ else."
      },
      {
        "id": "Q13_alt2",
        "concept_id": "old13_if_le",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "شرط أصغر من أو يساوي (<=)",
        "is_essential": true,
        "type": "mcq",
        "question": "علامة <= معناها إيه؟",
        "code": "",
        "options": [
          "لا يساوي",
          "يساوي فقط",
          "أكبر من أو يساوي",
          "أصغر من أو يساوي"
        ],
        "correct_index": 3,
        "explanation": "<= يعني أصغر من أو يساوي."
      }
    ],
    "old14_else_rule": [
      {
        "id": "Q14_alt1",
        "concept_id": "old14_else_rule",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "قواعد قسم else",
        "is_essential": true,
        "type": "mcq",
        "question": "هل ينفع نكتب شرط بعد else مثل: else x > 5: ؟",
        "code": "",
        "options": [
          "ممكن أحياناً",
          "أيوه ينفع",
          "لازم شرط",
          "لأ، else بتتكتب لوحدها وبعدها نقطتين : بدون شرط"
        ],
        "correct_index": 3,
        "explanation": "else مبتاخدش شرط؛ لو عايزين شرط بديل بنستخدم elif."
      },
      {
        "id": "Q14_alt2",
        "concept_id": "old14_else_rule",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "قواعد قسم else",
        "is_essential": true,
        "type": "mcq",
        "question": "لو شرط if كان صح (True)، هل else هتتنفذ؟",
        "code": "",
        "options": [
          "أيوه الاتنين بيتنفذوا",
          "لأ، بتتجاهل else تماماً",
          "بيعمل خطأ",
          "البرنامج بيقف"
        ],
        "correct_index": 1,
        "explanation": "لو تحقق شرط if بيتجاهل باقي الأقسام."
      }
    ],
    "old15_str_if": [
      {
        "id": "Q15_alt1",
        "concept_id": "old15_str_if",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "مقارنة النصوص في if",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتب salt بدل cheese، هيطبع إيه؟",
        "code": "",
        "options": [
          "go home",
          "Error",
          "buy chips",
          "salt"
        ],
        "correct_index": 0,
        "explanation": "الشرط ميتحققش فبيروح لـ else."
      },
      {
        "id": "Q15_alt2",
        "concept_id": "old15_str_if",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "مقارنة النصوص في if",
        "is_essential": true,
        "type": "mcq",
        "question": "هل بايثون بيفرق بين الحروف الكبيرة والصغيرة مثل Cheese و cheese؟",
        "code": "",
        "options": [
          "لأ زي بعض",
          "بيتجاهل الكابيتال",
          "بيصلحها لوحده",
          "أيوه بيفرق ولا يعتبرهم متطابقين"
        ],
        "correct_index": 3,
        "explanation": "بايثون حساس لحالة الأحرف (Case Sensitive)."
      }
    ],
    "old16_password": [
      {
        "id": "Q16_alt1",
        "concept_id": "old16_password",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "فحص كلمة المرور (s5p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتب 1234abc هيطبع إيه؟",
        "code": "",
        "options": [
          "Error",
          "Correct password",
          "1234abc",
          "wrong password"
        ],
        "correct_index": 1,
        "explanation": "الباسوورد مطابق فيطبع Correct password."
      },
      {
        "id": "Q16_alt2",
        "concept_id": "old16_password",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "فحص كلمة المرور (s5p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه حطينا \"1234abc\" بين علامات تنصيص؟",
        "code": "",
        "options": [
          "ملهاش لازمة",
          "عشان الضرب",
          "عشان ده نص (String) فيه أرقام وحروف",
          "عشان رقم صحيح"
        ],
        "correct_index": 2,
        "explanation": "أي نص فيه حروف لازم يتحط بين علامات تنصيص."
      }
    ],
    "old17_elif_meaning": [
      {
        "id": "Q17_alt1",
        "concept_id": "old17_elif_meaning",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "معنى elif",
        "is_essential": true,
        "type": "mcq",
        "question": "ينفع نكتب كذا elif ورا بعض في نفس الكود؟",
        "code": "",
        "options": [
          "لأ واحدة بس",
          "اتنين بالكتير",
          "أيوه نقدر نكتب أي عدد نحتاجه",
          "ممنوع"
        ],
        "correct_index": 2,
        "explanation": "ينفع نكتب أكتر من elif حسب عدد الحالات."
      },
      {
        "id": "Q17_alt2",
        "concept_id": "old17_elif_meaning",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "معنى elif",
        "is_essential": true,
        "type": "mcq",
        "question": "لو شرط if الأولاني صح، هل بايثون هيفحص elif اللي بعده؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "أيوه هيفحصهم كلهم",
          "لأ، بيتجاهل باقي الـ elif بمجرد ما يلاقي أول شرط صح",
          "البرنامج هيقف"
        ],
        "correct_index": 2,
        "explanation": "أول ما شرط يتحقق بينفذه ويخرج من سلسلة الشروط."
      }
    ],
    "old18_grades": [
      {
        "id": "Q18_alt1",
        "concept_id": "old18_grades",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "كود الدرجات (s6p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الطالب جاب 95 في نفس الكود، هيطبع إيه؟",
        "code": "",
        "options": [
          "AB",
          "B",
          "A",
          "F"
        ],
        "correct_index": 2,
        "explanation": "95 >= 90 صح فيطبع A."
      },
      {
        "id": "Q18_alt2",
        "concept_id": "old18_grades",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "كود الدرجات (s6p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جاب 40، هيطبع إيه؟",
        "code": "",
        "options": [
          "A",
          "F",
          "B",
          "ولا حاجة"
        ],
        "correct_index": 1,
        "explanation": "40 ماحققتش أي شرط فيطبع F."
      }
    ],
    "old19_chips_elif": [
      {
        "id": "Q19_alt1",
        "concept_id": "old19_chips_elif",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "كود النكهات (s6p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو chips = \"tomato\" ومش موجودة في الشروط، هيطبع إيه؟",
        "code": "",
        "options": [
          "buy kebab",
          "buy cheese",
          "Error",
          "go home"
        ],
        "correct_index": 3,
        "explanation": "هيدخل في else ويطبع go home."
      },
      {
        "id": "Q19_alt2",
        "concept_id": "old19_chips_elif",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "كود النكهات (s6p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "الأقواس () في print(\"buy kebab\") وظيفتها إيه؟",
        "code": "",
        "options": [
          "للضرب",
          "للمقارنة",
          "للزينة",
          "دي أقواس دالة الطباعة ولازم تتكتب"
        ],
        "correct_index": 3,
        "explanation": "أي دالة مثل print أو input بتاخد أقواس ()."
      }
    ],
    "old20_indentation": [
      {
        "id": "Q20_alt1",
        "concept_id": "old20_indentation",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "المسافة البادئة (Indentation)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو نسينا المسافة البادئة وكتبنا print على أول السطر تحت الـ if، هيحصل إيه؟",
        "code": "",
        "options": [
          "هيمسح السطر",
          "هيشتغل عادي",
          "خطأ IndentationError",
          "هيطبع مسافة"
        ],
        "correct_index": 2,
        "explanation": "بايثون بيعمل IndentationError لو نسيت المسافة."
      },
      {
        "id": "Q20_alt2",
        "concept_id": "old20_indentation",
        "part_id": "part2",
        "part_title": "الجزء 2: الجمل الشرطية (if / elif / else) والمقارنات",
        "topic": "المسافة البادئة (Indentation)",
        "is_essential": true,
        "type": "mcq",
        "question": "الزرار اللي بنعمل بيه المسافة البادئة بسرعة في الكيبورد هو:",
        "code": "",
        "options": [
          "Tab",
          "Esc",
          "Shift",
          "Enter"
        ],
        "correct_index": 0,
        "explanation": "زرار Tab."
      }
    ],
    "w01_seq_0_to_5": [
      {
        "id": "Q21_alt1",
        "concept_id": "w01_seq_0_to_5",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة من 0 إلى 5",
        "is_essential": true,
        "type": "mcq",
        "question": "أول رقم هيتطبع في الكود ده كام؟",
        "code": "x = 0\nwhile x <= 3:\n    print(x)\n    x = x + 1",
        "options": [
          "0",
          "3",
          "1",
          "4"
        ],
        "correct_index": 0,
        "explanation": "print(x) جت قبل الزيادة، فهيتطبع 0 أولاً."
      },
      {
        "id": "Q21_alt2",
        "concept_id": "w01_seq_0_to_5",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة من 0 إلى 5",
        "is_essential": true,
        "type": "mcq",
        "question": "آخر رقم هيتطبع جوه اللوب كام؟",
        "code": "x = 1\nwhile x <= 4:\n    print(x)\n    x = x + 1",
        "options": [
          "4",
          "3",
          "1",
          "5"
        ],
        "correct_index": 0,
        "explanation": "الشرط x <= 4 بيسمح للـ 4 تتطبع."
      }
    ],
    "w02_lt_vs_le": [
      {
        "id": "Q22_alt1",
        "concept_id": "w02_lt_vs_le",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "الفرق بين < و <= في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الأرقام اللي هتتطبع هنا؟",
        "code": "x = 0\nwhile x < 3:\n    print(x)\n    x = x + 1",
        "options": [
          "0, 1, 2, 3",
          "1, 2, 3",
          "0, 3",
          "0, 1, 2"
        ],
        "correct_index": 3,
        "explanation": "بتقف عند 2 لأن 3 مش أقل من 3."
      },
      {
        "id": "Q22_alt2",
        "concept_id": "w02_lt_vs_le",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "الفرق بين < و <= في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نطبع من 1 لـ 5 شاملة الرقم 5، نكتب أي شرط؟",
        "code": "",
        "options": [
          "while x < 5:",
          "while x <= 5:",
          "while x > 5:",
          "while x == 5:"
        ],
        "correct_index": 1,
        "explanation": "علامة <= بتشمل الرقم 5."
      }
    ],
    "w03_even_seq": [
      {
        "id": "Q23_alt1",
        "concept_id": "w03_even_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الأعداد الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو بدأنا x = 2 وبنزود 2 كل لفة، الرقم اللي بعد 4 كام؟",
        "code": "",
        "options": [
          "6",
          "4",
          "5",
          "8"
        ],
        "correct_index": 0,
        "explanation": "4 + 2 = 6."
      },
      {
        "id": "Q23_alt2",
        "concept_id": "w03_even_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الأعداد الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "كام رقم هيتطبع من الكود ده؟",
        "code": "x = 2\nwhile x <= 6:\n    print(x)\n    x = x + 2",
        "options": [
          "6 أرقام",
          "رقمين",
          "4 أرقام",
          "3 أرقام (2, 4, 6)"
        ],
        "correct_index": 3,
        "explanation": "هيتطبع 2 و 4 و 6."
      }
    ],
    "w04_odd_seq": [
      {
        "id": "Q24_alt1",
        "concept_id": "w04_odd_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الأعداد الفردية",
        "is_essential": true,
        "type": "mcq",
        "question": "في المتسلسلة 1, 3, 5, ... الرقم اللي بعد 5 كام؟",
        "code": "",
        "options": [
          "9",
          "8",
          "7",
          "6"
        ],
        "correct_index": 2,
        "explanation": "5 + 2 = 7."
      },
      {
        "id": "Q24_alt2",
        "concept_id": "w04_odd_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الأعداد الفردية",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نطبع الأعداد الفردية (1, 3, 5, 7)، نبدأ بكام ونزود كام؟",
        "code": "",
        "options": [
          "نبدأ بـ 1 ونزود 2",
          "نبدأ بـ 0 ونزود 2",
          "نبدأ بـ 1 ونزود 1",
          "نبدأ بـ 2 ونزود 2"
        ],
        "correct_index": 0,
        "explanation": "1 + 2 = 3 + 2 = 5..."
      }
    ],
    "w05_after_loop_s3p3": [
      {
        "id": "Q25_alt1",
        "concept_id": "w05_after_loop_s3p3",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "قيمة المتغير بعد اللوب (s3p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود ده: print(x) بره اللوب هتطبع كام؟",
        "code": "x = 10\nwhile x <= 30:\n    x = x + 10\nprint(x)",
        "options": [
          "10",
          "40",
          "20",
          "30"
        ],
        "correct_index": 1,
        "explanation": "عند 30 بتزيد 10 فتبقى 40 وتخرج من اللوب وتُطبع 40."
      },
      {
        "id": "Q25_alt2",
        "concept_id": "w05_after_loop_s3p3",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "قيمة المتغير بعد اللوب (s3p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه اللوب while x <= 5: بتقف عند 6؟",
        "code": "",
        "options": [
          "عشان x بدأت بصفر",
          "لأن 6 مش أصغر من أو تساوي 5 فالشرط بقى False",
          "عشان مفيش print",
          "لأن بايثون بيقف عند 5 دايماً"
        ],
        "correct_index": 1,
        "explanation": "الرقم 6 بيكسر الشرط."
      }
    ],
    "w06_order_inc_print": [
      {
        "id": "Q26_alt1",
        "concept_id": "w06_order_inc_print",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "ترتيب الزيادة قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "أول رقم هيتطبع هنا كام؟",
        "code": "x = 5\nwhile x < 10:\n    x = x + 5\n    print(x)",
        "options": [
          "15",
          "0",
          "10",
          "5"
        ],
        "correct_index": 2,
        "explanation": "x زادت من 5 لـ 10 قبل الطباعة."
      },
      {
        "id": "Q26_alt2",
        "concept_id": "w06_order_inc_print",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "ترتيب الزيادة قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x=10 وكتبنا while x <= 5: print(x)، هتطبع إيه؟",
        "code": "",
        "options": [
          "لوب لا نهائية",
          "هتطبع 5",
          "مش هتطبع حاجة لأن الشرط غلط من البداية",
          "هتطبع 10"
        ],
        "correct_index": 2,
        "explanation": "10 <= 5 غلط (False) فمش هتدخل اللوب."
      }
    ],
    "w07_countdown": [
      {
        "id": "Q27_alt1",
        "concept_id": "w07_countdown",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة العد التنازلي (-)",
        "is_essential": true,
        "type": "mcq",
        "question": "آخر رقم يتطبع في الكود ده كام؟",
        "code": "x = 10\nwhile x >= 2:\n    print(x)\n    x = x - 2",
        "options": [
          "2",
          "0",
          "4",
          "10"
        ],
        "correct_index": 0,
        "explanation": "بتنقص 2: 10, 8, 6, 4, 2."
      },
      {
        "id": "Q27_alt2",
        "concept_id": "w07_countdown",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة العد التنازلي (-)",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الأرقام اللي هتتطبع هنا؟",
        "code": "x = 20\nwhile x > 0:\n    print(x)\n    x = x - 5",
        "options": [
          "15, 10, 5",
          "20, 15, 10, 5",
          "20, 15, 10, 5, 0",
          "20, 10"
        ],
        "correct_index": 1,
        "explanation": "الشرط x > 0 فالصفر مش هيتطبع."
      }
    ],
    "w08_mul_2_s3p4": [
      {
        "id": "Q28_alt1",
        "concept_id": "w08_mul_2_s3p4",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة المضاعفة (s3p4.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في نفس الكود لحد 128: الرقم اللي بعد 32 كام؟",
        "code": "",
        "options": [
          "34",
          "64",
          "48",
          "128"
        ],
        "correct_index": 1,
        "explanation": "32 * 2 = 64."
      },
      {
        "id": "Q28_alt2",
        "concept_id": "w08_mul_2_s3p4",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة المضاعفة (s3p4.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو بدأنا x = 0 وضربنا x = x * 2، إيه اللي هيحصل؟",
        "code": "",
        "options": [
          "لوب لا نهائية لأن 0 * 2 = 0 دايماً",
          "هتطبع 2, 4, 8",
          "هتقف عند 10",
          "هتطبع 1"
        ],
        "correct_index": 0,
        "explanation": "في متسلسلة الضرب مينفعش نبدأ بصفر."
      }
    ],
    "w09_mul_3_10": [
      {
        "id": "Q29_alt1",
        "concept_id": "w09_mul_3_10",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الضرب في 3",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الأرقام اللي هتتطبع هنا؟",
        "code": "x = 1\nwhile x <= 1000:\n    print(x)\n    x = x * 10",
        "options": [
          "10, 20, 30",
          "1, 10, 100, 1000",
          "1, 100, 1000",
          "1, 11, 21"
        ],
        "correct_index": 1,
        "explanation": "الضرب في 10 بيزود صفر كل لفة."
      },
      {
        "id": "Q29_alt2",
        "concept_id": "w09_mul_3_10",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة الضرب في 3",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 2 وضربنا في 3 لحد 20، تاني رقم يتطبع كام؟",
        "code": "",
        "options": [
          "9",
          "5",
          "6",
          "18"
        ],
        "correct_index": 2,
        "explanation": "2 * 3 = 6."
      }
    ],
    "w10_div_2_seq": [
      {
        "id": "Q30_alt1",
        "concept_id": "w10_div_2_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة القسمة الصحيحة على 2",
        "is_essential": true,
        "type": "mcq",
        "question": "قيمة 1 // 2 في بايثون بتساوي كام؟",
        "code": "",
        "options": [
          "0.5",
          "1",
          "2",
          "0"
        ],
        "correct_index": 3,
        "explanation": "القسمة الصحيحة تهمل الكسر 0.5 وتطلع 0."
      },
      {
        "id": "Q30_alt2",
        "concept_id": "w10_div_2_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: المتسلسلات بالـ while loop (العد والقفز والضرب)",
        "topic": "متسلسلة القسمة الصحيحة على 2",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 20 وكتبنا x += 5 (اختصار لـ x = x + 5)، تبقى كام؟",
        "code": "",
        "options": [
          "15",
          "25",
          "5",
          "100"
        ],
        "correct_index": 1,
        "explanation": "x += 5 معناها زود 5 على x."
      }
    ],
    "w11_sum_1_to_3": [
      {
        "id": "Q31_alt1",
        "concept_id": "w11_sum_1_to_3",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "مجموع المتسلسلة (1 إلى 3)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جمعنا من 1 لـ 4 (x <= 4)، المجموع كام؟",
        "code": "",
        "options": [
          "15",
          "4",
          "6",
          "10"
        ],
        "correct_index": 3,
        "explanation": "1 + 2 + 3 + 4 = 10."
      },
      {
        "id": "Q31_alt2",
        "concept_id": "w11_sum_1_to_3",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "مجموع المتسلسلة (1 إلى 3)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جمعنا الأعداد الزوجية 2 + 4 + 6 (x=2, x<=6, x=x+2)، المجموع كام؟",
        "code": "",
        "options": [
          "6",
          "10",
          "12",
          "8"
        ],
        "correct_index": 2,
        "explanation": "2 + 4 + 6 = 12."
      }
    ],
    "w12_sum_const_s2p1": [
      {
        "id": "Q32_alt1",
        "concept_id": "w12_sum_const_s2p1",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "تجميع قيمة ثابتة (مثل s2p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو s بدأت بـ 10 وجمعنا عليها 1, 2, 3، الناتج النهائي كام؟",
        "code": "s = 10\nx = 1\nwhile x <= 3:\n    s = s + x\n    x = x + 1\nprint(s)",
        "options": [
          "16",
          "10",
          "6",
          "13"
        ],
        "correct_index": 0,
        "explanation": "10 + 1 + 2 + 3 = 16."
      },
      {
        "id": "Q32_alt2",
        "concept_id": "w12_sum_const_s2p1",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "تجميع قيمة ثابتة (مثل s2p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه بنعرف s = 0 قبل اللوب مش جواها؟",
        "code": "",
        "options": [
          "عشان لو جوه اللوب هيتصفر في كل لفة ومش هيجمع",
          "ملهاش لازمة",
          "للشكل بس",
          "عشان السرعة"
        ],
        "correct_index": 0,
        "explanation": "لو اتصفرت جوه اللوب هنخسر المجموع القديم."
      }
    ],
    "w13_trace_s_inside": [
      {
        "id": "Q33_alt1",
        "concept_id": "w13_trace_s_inside",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "تتبع الطباعة داخل وخارج اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نطبع المجموع النهائي مرة واحدة بس، نحط print(s) فين؟",
        "code": "",
        "options": [
          "جوه اللوب",
          "جوه if",
          "قبل اللوب",
          "بره اللوب بدون مسافة بادئة"
        ],
        "correct_index": 3,
        "explanation": "السطر اللي بره اللوب بيتنفذ مرة واحدة في الآخر."
      },
      {
        "id": "Q33_alt2",
        "concept_id": "w13_trace_s_inside",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "تتبع الطباعة داخل وخارج اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "كام سطر هيتطبع من الكود اللي فوق؟",
        "code": "",
        "options": [
          "4 سطور",
          "سطر واحد",
          "3 سطور",
          "6 سطور"
        ],
        "correct_index": 2,
        "explanation": "اللوب لفت 3 مرات و print جواها."
      }
    ],
    "w14_prod_and_count": [
      {
        "id": "Q34_alt1",
        "concept_id": "w14_prod_and_count",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "حاصل ضرب المتسلسلة (p = p * x)",
        "is_essential": true,
        "type": "mcq",
        "question": "المتغير count هنا هيطبع كام في الآخر؟",
        "code": "count = 0\nx = 2\nwhile x <= 8:\n    count = count + 1\n    x = x + 2\nprint(count)",
        "options": [
          "4",
          "5",
          "2",
          "8"
        ],
        "correct_index": 0,
        "explanation": "القيم 2, 4, 6, 8 يعني 4 لفات."
      },
      {
        "id": "Q34_alt2",
        "concept_id": "w14_prod_and_count",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "حاصل ضرب المتسلسلة (p = p * x)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه بدأنا p = 1 مش p = 0 في كود الضرب؟",
        "code": "",
        "options": [
          "ملهاش فرق",
          "عشان يطبع 1",
          "عشان الضرب في صفر هيخلي الناتج صفر دايماً",
          "عشان 1 أكبر"
        ],
        "correct_index": 2,
        "explanation": "المحايد الضربي هو 1."
      }
    ],
    "w15_break_before": [
      {
        "id": "Q35_alt1",
        "concept_id": "w15_break_before",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "أمر break قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "أمر break في بايثون بيعمل إيه؟",
        "code": "",
        "options": [
          "بيوقف اللوب ويخرج منها فوراً",
          "بيطبع break",
          "بيعيد اللوب من الأول",
          "بيمسح المتغير"
        ],
        "correct_index": 0,
        "explanation": "break بتكسر حلقة التكرار فوراً."
      },
      {
        "id": "Q35_alt2",
        "concept_id": "w15_break_before",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "أمر break قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا if x == 4 إلى if x == 2، هيطبع إيه؟",
        "code": "",
        "options": [
          "1, 2, 3",
          "1, 2",
          "2 فقط",
          "1 فقط"
        ],
        "correct_index": 3,
        "explanation": "هيطبع 1 ويقف عند 2."
      }
    ],
    "w16_break_after": [
      {
        "id": "Q36_alt1",
        "concept_id": "w16_break_after",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "أمر break بعد الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الشرط if x == 6: break بعد print(x)، آخر رقم يتطبع كام؟",
        "code": "",
        "options": [
          "7",
          "6",
          "10",
          "5"
        ],
        "correct_index": 1,
        "explanation": "هيطبع 6 وبعدين يقف."
      },
      {
        "id": "Q36_alt2",
        "concept_id": "w16_break_after",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "أمر break بعد الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "في كود (s1.py) لعبة التخمين: لما n == x، الكود عمل إيه؟",
        "code": "",
        "options": [
          "بدأ من 0",
          "مسح الرقم",
          "لف للأبد",
          "طبع \"won\" ونفذ break عشان اللعبة تخلص"
        ],
        "correct_index": 3,
        "explanation": "أمر break أوقف اللوب عند الفوز."
      }
    ],
    "w17_while_1_gt_0": [
      {
        "id": "Q37_alt1",
        "concept_id": "w17_while_1_gt_0",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "الشرط الدائم while 1 > 0: (s2p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "معنى while 1 > 0: إيه؟",
        "code": "",
        "options": [
          "لوب شغالة دايماً مش بتقف غير بـ break لأن 1 أكبر من 0 دايماً",
          "بتطبع 1",
          "بتلف مرة واحدة",
          "مش بتشتغل"
        ],
        "correct_index": 0,
        "explanation": "1 > 0 شرط صحيح دائماً (زي while True:)."
      },
      {
        "id": "Q37_alt2",
        "concept_id": "w17_while_1_gt_0",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "الشرط الدائم while 1 > 0: (s2p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "البديل المشهور لـ while 1 > 0: في بايثون هو:",
        "code": "",
        "options": [
          "if 1 > 0:",
          "while True:",
          "while 0:",
          "while False:"
        ],
        "correct_index": 1,
        "explanation": "while True: لها نفس الوظيفة."
      }
    ],
    "w18_filter_even_odd": [
      {
        "id": "Q38_alt1",
        "concept_id": "w18_filter_even_odd",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "فلترة الأعداد الزوجية في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا الشرط إلى if x % 2 != 0: (من 1 لـ 5)، هيطبع إيه؟",
        "code": "",
        "options": [
          "2, 4",
          "0",
          "1, 2, 3",
          "1, 3, 5"
        ],
        "correct_index": 3,
        "explanation": "الرمز != معناه لا يساوي، فبيطبع الأعداد الفردية."
      },
      {
        "id": "Q38_alt2",
        "concept_id": "w18_filter_even_odd",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "فلترة الأعداد الزوجية في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الشرط if x % 3 == 0: من 1 لـ 9، هيطبع إيه؟",
        "code": "",
        "options": [
          "3, 6, 9",
          "2, 4, 6",
          "1, 2, 3",
          "3, 9"
        ],
        "correct_index": 0,
        "explanation": "مضاعفات الـ 3 هي 3 و 6 و 9."
      }
    ],
    "w19_special_if_seq": [
      {
        "id": "Q39_alt1",
        "concept_id": "w19_special_if_seq",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "شرط خاص وسط المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود ده: إيه اللي هيتطبع؟",
        "code": "x = 1\nwhile x <= 8:\n    if x > 5:\n        print(x)\n    x = x + 1",
        "options": [
          "6, 7, 8",
          "1, 2, 3, 4, 5",
          "5, 6, 7, 8",
          "6, 7"
        ],
        "correct_index": 0,
        "explanation": "الأرقام الأكبر من 5 هي 6 و 7 و 8."
      },
      {
        "id": "Q39_alt2",
        "concept_id": "w19_special_if_seq",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "شرط خاص وسط المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود الأصلي، كلمة two اتطبعت كام مرة؟",
        "code": "",
        "options": [
          "ولا مرة",
          "3 مرات",
          "مرتين",
          "مرة واحدة فقط (عند x == 2)"
        ],
        "correct_index": 3,
        "explanation": "الشرط x == 2 بيتحقق مرة واحدة."
      }
    ],
    "w20_indent_bug": [
      {
        "id": "Q40_alt1",
        "concept_id": "w20_indent_bug",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نصلحها ونخلي x تزيد كل لفة، نحط x = x + 1 فين؟",
        "code": "",
        "options": [
          "نمسحها",
          "على نفس مستوى if و print(x) جوه الـ while مباشرة",
          "جوه الـ if",
          "قبل الـ while"
        ],
        "correct_index": 1,
        "explanation": "لازم تبقى تابعة للـ while مباشرة."
      },
      {
        "id": "Q40_alt2",
        "concept_id": "w20_indent_bug",
        "part_id": "part4",
        "part_title": "الجزء 4: متسلسلات التجميع (s = s + x) والشروط و break",
        "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
        "is_essential": true,
        "type": "mcq",
        "question": "في لعبة التخمين (s1.py)، أمر random.randrange(1, 1000) بيعمل إيه؟",
        "code": "",
        "options": [
          "بيطبع 1000",
          "بيجمع 1 على 1000",
          "بيوقف اللوب",
          "بيختار رقم عشوائي بين 1 و 999"
        ],
        "correct_index": 3,
        "explanation": "دالة random.randrange بتختار رقم عشوائي."
      }
    ],
    "w21_typo_while": [
      {
        "id": "Q41_alt1",
        "concept_id": "w21_typo_while",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة while",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب كلمة while الصحيحة بالإنجليزية في المربع:",
        "code": "",
        "target_word": "while",
        "accepted_answers": [
          "while"
        ],
        "explanation": "تكتب w-h-i-l-e بحروف صغيرة."
      },
      {
        "id": "Q41_alt2",
        "concept_id": "w21_typo_while",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة while",
        "is_essential": true,
        "type": "mcq",
        "question": "أي كلمة هي الصحيحة لبداية حلقة التكرار في بايثون؟",
        "code": "",
        "options": [
          "whle",
          "wile",
          "while",
          "While"
        ],
        "correct_index": 2,
        "explanation": "تكتب while بحروف صغيرة بالكامل."
      }
    ],
    "w22_missing_colon": [
      {
        "id": "Q42_alt1",
        "concept_id": "w22_missing_colon",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "الرمز الناقص في نهاية while",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الرمز الإجباري في آخر سطر while x < 5 أو if x > 5 ؟",
        "code": "",
        "options": [
          ": (نقطتين فوق بعض)",
          "=",
          "; (فاصلة منقوطة)",
          "."
        ],
        "correct_index": 0,
        "explanation": "علامة النقطتين (:) ضرورية في نهاية السطر."
      },
      {
        "id": "Q42_alt2",
        "concept_id": "w22_missing_colon",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "الرمز الناقص في نهاية while",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب علامة النقطتين فوق بعض (:) في المربع:",
        "code": "",
        "target_word": ":",
        "accepted_answers": [
          ":",
          "colon"
        ],
        "explanation": "تكتب (:) بالضغط على Shift + ك."
      }
    ],
    "w23_step_missing_2": [
      {
        "id": "Q43_alt1",
        "concept_id": "w23_step_missing_2",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال خطوة المتسلسلة الزوجية",
        "is_essential": true,
        "type": "typing",
        "question": "للمتسلسلة 5, 10, 15, 20 — اكتب الرقم الناقص مكان (__):",
        "code": "x = 5\nwhile x <= 20:\n    print(x)\n    x = x + __",
        "target_word": "5",
        "accepted_answers": [
          "5"
        ],
        "explanation": "كل رقم بيزيد 5."
      },
      {
        "id": "Q43_alt2",
        "concept_id": "w23_step_missing_2",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال خطوة المتسلسلة الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "للمتسلسلة 0, 3, 6, 9 — المفروض نزود x بكام كل لفة؟",
        "code": "",
        "options": [
          "3",
          "2",
          "1",
          "6"
        ],
        "correct_index": 0,
        "explanation": "الزيادة بمقدار 3."
      }
    ],
    "w24_mul_operator": [
      {
        "id": "Q44_alt1",
        "concept_id": "w24_mul_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال علامة الضرب في المتسلسلة",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب رمز الضرب المستخدم في بايثون في المربع:",
        "code": "",
        "target_word": "*",
        "accepted_answers": [
          "*"
        ],
        "explanation": "رمز الضرب هو *."
      },
      {
        "id": "Q44_alt2",
        "concept_id": "w24_mul_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال علامة الضرب في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر الصح لمضاعفة x بالضرب في 2 هو:",
        "code": "",
        "options": [
          "x = x + 2",
          "x = x / 2",
          "x = x x 2",
          "x = x * 2"
        ],
        "correct_index": 3,
        "explanation": "بنستخدم * للضرب."
      }
    ],
    "w25_sub_operator": [
      {
        "id": "Q45_alt1",
        "concept_id": "w25_sub_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال علامة الطرح في العد التنازلي",
        "is_essential": true,
        "type": "typing",
        "question": "لعمل عد تنازلي 10, 8, 6, 4 — اكتب علامة الطرح في المربع:",
        "code": "x = 10\nwhile x >= 4:\n    print(x)\n    x = x __ 2",
        "target_word": "-",
        "accepted_answers": [
          "-"
        ],
        "explanation": "بنطرح 2 باستخدام علامة (-)."
      },
      {
        "id": "Q45_alt2",
        "concept_id": "w25_sub_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "إكمال علامة الطرح في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا x = x + 1 بدل x = x - 1 في العد التنازلي من 5 لـ 1، إيه اللي هيحصل؟",
        "code": "",
        "options": [
          "هيعد تنازلي عادي",
          "هينقص 1",
          "هيقف عند 5",
          "x هتزيد للأبد ومش هتقف اللوب"
        ],
        "correct_index": 3,
        "explanation": "لازم نطرح (-) عشان ننزل من 5 لـ 1."
      }
    ],
    "w26_typo_break": [
      {
        "id": "Q46_alt1",
        "concept_id": "w26_typo_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة break",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب كلمة break الصحيحة في المربع:",
        "code": "",
        "target_word": "break",
        "accepted_answers": [
          "break"
        ],
        "explanation": "تكتب b-r-e-a-k."
      },
      {
        "id": "Q46_alt2",
        "concept_id": "w26_typo_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة break",
        "is_essential": true,
        "type": "mcq",
        "question": "أي كلمة توقف الـ while loop فوراً؟",
        "code": "",
        "options": [
          "brek",
          "stop",
          "exit",
          "break"
        ],
        "correct_index": 3,
        "explanation": "أمر الإيقاف هو break."
      }
    ],
    "w27_cond_ge_countdown": [
      {
        "id": "Q47_alt1",
        "concept_id": "w27_cond_ge_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "كتابة علامة الشرط للعد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا while x <= 1: وبداية x = 10، اللوب هتشتغل كام مرة؟",
        "code": "",
        "options": [
          "10 مرات",
          "للأبد",
          "ولا مرة لأن 10 مش <= 1",
          "مرة واحدة"
        ],
        "correct_index": 2,
        "explanation": "10 <= 1 خطأ من البداية."
      },
      {
        "id": "Q47_alt2",
        "concept_id": "w27_cond_ge_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "كتابة علامة الشرط للعد التنازلي",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب علامة (أكبر من أو يساوي) في بايثون:",
        "code": "",
        "target_word": ">=",
        "accepted_answers": [
          ">="
        ],
        "explanation": "تكتب >= بدون مسافات."
      }
    ],
    "w28_typo_print_input": [
      {
        "id": "Q48_alt1",
        "concept_id": "w28_typo_print_input",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة print (القديم)",
        "is_essential": true,
        "type": "typing",
        "question": "صحح الخطأ الإملائي في دالة الإدخال: inpt(\"Enter: \")",
        "code": "",
        "target_word": "input",
        "accepted_answers": [
          "input",
          "input()"
        ],
        "explanation": "دالة الإدخال تكتب input بحرف u."
      },
      {
        "id": "Q48_alt2",
        "concept_id": "w28_typo_print_input",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "تصحيح كلمة print (القديم)",
        "is_essential": true,
        "type": "mcq",
        "question": "أي كلمة هي الصحيحة للشرط البديل في بايثون؟",
        "code": "",
        "options": [
          "eilf",
          "elif",
          "elseif",
          "else if"
        ],
        "correct_index": 1,
        "explanation": "في بايثون تكتب elif."
      }
    ],
    "w29_missing_inc_line": [
      {
        "id": "Q49_alt1",
        "concept_id": "w29_missing_inc_line",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "اكتشاف السطر الناقص في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "الخطأ اللي بتفضل فيه اللوب شغالة للأبد اسمه:",
        "code": "",
        "options": [
          "Infinite Loop (لوب لا نهائية)",
          "Break Loop",
          "Syntax Error",
          "Type Error"
        ],
        "correct_index": 0,
        "explanation": "تسمى حلقة لا نهائية (Infinite Loop)."
      },
      {
        "id": "Q49_alt2",
        "concept_id": "w29_missing_inc_line",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "اكتشاف السطر الناقص في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو زودنا x = x + 1 تحت print(x)، آخر رقم يتطبع كام؟",
        "code": "",
        "options": [
          "1",
          "6",
          "4",
          "5"
        ],
        "correct_index": 3,
        "explanation": "هيمشي من 1 لـ 5 ويقف."
      }
    ],
    "w30_wrong_dir_countdown": [
      {
        "id": "Q50_alt1",
        "concept_id": "w30_wrong_dir_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "خطأ اتجاه العداد في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "التصحيح السليم لسطر x = x + 1 هنا هو:",
        "code": "",
        "options": [
          "x = x - 1",
          "x <= 1",
          "x = 1",
          "x = x * 1"
        ],
        "correct_index": 0,
        "explanation": "لازم ننقص 1 كل مرة: x = x - 1."
      },
      {
        "id": "Q50_alt2",
        "concept_id": "w30_wrong_dir_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود الـ while والأساسيات",
        "topic": "خطأ اتجاه العداد في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود cup = tea (نسيان علامات التنصيص): التصحيح السليم هو:",
        "code": "",
        "options": [
          "cup = 'tea",
          "cup = (tea)",
          "cup = \"tea\"",
          "cup = tea()"
        ],
        "correct_index": 2,
        "explanation": "أي نص صريح لازم يتحط بين علامات تنصيص \"tea\"."
      }
    ]
  }
};
