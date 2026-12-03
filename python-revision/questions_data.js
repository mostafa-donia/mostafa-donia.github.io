const REVISION_DATA = {
  "version": 4,
  "description": "Genie Tech Python - While Loop Sequences Revision (150 Questions)",
  "essential_questions": [
    {
      "id": "Q01",
      "concept_id": "seq01_basic_0_to_5",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "طباعة متسلسلة من 0 إلى 5",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع على الشاشة لما نشغل المتسلسلة دي؟",
      "code": "x = 0\nwhile x <= 5:\n    print(x)\n    x = x + 1",
      "options": [
        "0, 5",
        "0, 1, 2, 3, 4",
        "0, 1, 2, 3, 4, 5",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 2,
      "explanation": "المتغير x بيبدأ من 0، والشرط <= 5 معناه يطبع لحد ما يوصل 5."
    },
    {
      "id": "Q02",
      "concept_id": "seq02_lt_vs_le",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "الفرق بين < و <=",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في علامة < (أصغر من فقط): إيه آخر رقم هيتطبع هنا؟",
      "code": "x = 1\nwhile x < 5:\n    print(x)\n    x = x + 1",
      "options": [
        "4",
        "3",
        "5",
        "6"
      ],
      "correct_index": 0,
      "explanation": "الشرط x < 5 معناه أصغر من 5 فقط، يعني 5 مش هتدخل اللوب وآخر رقم يتطبع هو 4."
    },
    {
      "id": "Q03",
      "concept_id": "seq03_even_seq",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "متسلسلة الأعداد الزوجية",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه المتسلسلة اللي هتتطبع من الكود ده؟",
      "code": "x = 0\nwhile x <= 8:\n    print(x)\n    x = x + 2",
      "options": [
        "0, 4, 8",
        "0, 1, 2, 3, 4",
        "2, 4, 6, 8, 10",
        "0, 2, 4, 6, 8"
      ],
      "correct_index": 3,
      "explanation": "البداية 0 وفي كل لفة بنزود 2، فبنطبع الأعداد الزوجية لحد 8."
    },
    {
      "id": "Q04",
      "concept_id": "seq04_odd_seq",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "متسلسلة الأعداد الفردية",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 7:\n    print(x)\n    x = x + 2",
      "options": [
        "2, 4, 6",
        "1, 3, 5",
        "1, 3, 5, 7",
        "1, 2, 3, 4, 5, 6, 7"
      ],
      "correct_index": 2,
      "explanation": "x بيبدأ بـ 1 وبيزيد 2 في كل مرة: 1 ثم 3 ثم 5 ثم 7."
    },
    {
      "id": "Q05",
      "concept_id": "seq05_step_5",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "متسلسلة القفز بمقدار 5",
      "is_essential": true,
      "type": "mcq",
      "question": "كام مرة جملة print(x) هتتنفذ في الكود ده؟",
      "code": "x = 5\nwhile x <= 25:\n    print(x)\n    x = x + 5",
      "options": [
        "25 مرة",
        "5 مرات (5, 10, 15, 20, 25)",
        "4 مرات",
        "6 مرات"
      ],
      "correct_index": 1,
      "explanation": "القيم هي 5, 10, 15, 20, 25، يعني 5 مرات بالظبط."
    },
    {
      "id": "Q06",
      "concept_id": "seq06_after_loop_val",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "قيمة المتغير بعد انتهاء اللوب (مثل s3p3.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "لاحظ أن print(x) الأخيرة بره اللوب! هتطبع كام؟",
      "code": "x = 10\nwhile x <= 30:\n    x = x + 10\nprint(x)",
      "options": [
        "10",
        "40",
        "30",
        "20"
      ],
      "correct_index": 1,
      "explanation": "عندما تكون x = 30 الشرط (30 <= 30) صحيح فتزيد 10 وتصبح 40، ثم تقف اللوب وتُطبع 40."
    },
    {
      "id": "Q07",
      "concept_id": "seq07_step_3",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "متسلسلة القفز بمقدار 3",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 3\nwhile x <= 12:\n    print(x)\n    x = x + 3",
      "options": [
        "3, 6, 9, 12",
        "3, 6, 9",
        "3, 4, 5, 6",
        "0, 3, 6, 9, 12"
      ],
      "correct_index": 0,
      "explanation": "بنبدأ بـ 3 ونزود 3 في كل لفة حتى نصل إلى 12."
    },
    {
      "id": "Q08",
      "concept_id": "seq08_order_inc_print",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "ترتيب الزيادة قبل الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في الترتيب هنا: الزيادة x = x + 1 قبل print(x)! إيه اللي هيتطبع؟",
      "code": "x = 0\nwhile x < 3:\n    x = x + 1\n    print(x)",
      "options": [
        "1, 2, 3",
        "1, 2",
        "0, 1, 2, 3",
        "0, 1, 2"
      ],
      "correct_index": 0,
      "explanation": "لما x=0 بتزيد أولاً لتصبح 1 ثم تتطبع، وعند x=2 بتزيد لتصبح 3 وتُطبع ثم تقف اللوب."
    },
    {
      "id": "Q09",
      "concept_id": "seq09_false_start",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "شرط غير محقق من البداية",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيحصل لما نشغل الكود ده؟",
      "code": "x = 10\nwhile x <= 5:\n    print(x)\n    x = x + 1",
      "options": [
        "هيعمل لوب لا نهائية",
        "هيطبع من 10 لـ 5",
        "هيطبع 10",
        "مش هيطبع حاجة خالص لأن الشرط غلط من البداية"
      ],
      "correct_index": 3,
      "explanation": "هل 10 <= 5؟ لأ (False)، فالكود جوه اللوب مش هيتنفذ ولا مرة."
    },
    {
      "id": "Q10",
      "concept_id": "seq10_plus_equal",
      "part_id": "part1",
      "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
      "topic": "الصيغة المختصرة للزيادة (+=)",
      "is_essential": true,
      "type": "mcq",
      "question": "السطر x += 2 في المتسلسلة معناه إيه؟",
      "code": "x = 0\nwhile x <= 6:\n    print(x)\n    x += 2",
      "options": [
        "بيساوي x بـ 2",
        "بيضرب x في 2",
        "بيطرح 2 من x",
        "نفس معنى x = x + 2 (بيزود x بمقدار 2)"
      ],
      "correct_index": 3,
      "explanation": "العلامة += هي اختصار لإضافة قيمة على المتغير وتحديثه: x += 2 تعني x = x + 2."
    },
    {
      "id": "Q11",
      "concept_id": "seq11_countdown_1",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة العد التنازلي (- 1)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من كود العد التنازلي ده؟",
      "code": "x = 5\nwhile x >= 1:\n    print(x)\n    x = x - 1",
      "options": [
        "5, 4, 3, 2",
        "1, 2, 3, 4, 5",
        "5, 4, 3, 2, 1",
        "5, 0"
      ],
      "correct_index": 2,
      "explanation": "بنبدأ من 5 وبننقص 1 في كل لفة طالما x >= 1."
    },
    {
      "id": "Q12",
      "concept_id": "seq12_countdown_2",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "عد تنازلي بالقفز 2",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه آخر رقم هيتطبع من المتسلسلة التنازلية دي؟",
      "code": "x = 10\nwhile x >= 2:\n    print(x)\n    x = x - 2",
      "options": [
        "2",
        "0",
        "10",
        "4"
      ],
      "correct_index": 0,
      "explanation": "الأرقام هي 10, 8, 6, 4, 2، وبعد 2 بتنقص فتبقى 0 وتقف اللوب."
    },
    {
      "id": "Q13",
      "concept_id": "seq13_mul_2",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة المضاعفة (x * 2)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 16:\n    print(x)\n    x = x * 2",
      "options": [
        "1, 2, 4, 8, 16",
        "1, 4, 16",
        "1, 2, 3, 4, 5",
        "2, 4, 6, 8, 16"
      ],
      "correct_index": 0,
      "explanation": "بنبدأ بـ 1 وبنضرب في 2 كل لفة: 1 -> 2 -> 4 -> 8 -> 16."
    },
    {
      "id": "Q14",
      "concept_id": "seq14_s3p4_128",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة الحصة (s3p4.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الحصة (s3p4.py)، إيه الرقم اللي هيتطبع بعد 32 مباشرة؟",
      "code": "x = 1\nwhile x <= 128:\n    print(x)\n    x = x * 2",
      "options": [
        "34",
        "128",
        "64",
        "48"
      ],
      "correct_index": 2,
      "explanation": "المتسلسلة بتضرب في 2 كل مرة: 32 * 2 = 64."
    },
    {
      "id": "Q15",
      "concept_id": "seq15_mul_3",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة الضرب في 3",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 27:\n    print(x)\n    x = x * 3",
      "options": [
        "1, 4, 7, 10",
        "3, 6, 9, 27",
        "1, 3, 9, 27",
        "1, 3, 6, 12"
      ],
      "correct_index": 2,
      "explanation": "1 * 3 = 3، 3 * 3 = 9، 9 * 3 = 27."
    },
    {
      "id": "Q16",
      "concept_id": "seq16_mul_10",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة مضاعفات قوى الـ 10",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع من الكود ده؟",
      "code": "x = 1\nwhile x <= 1000:\n    print(x)\n    x = x * 10",
      "options": [
        "1, 100, 1000",
        "1, 11, 21",
        "1, 10, 100, 1000",
        "10, 20, 30"
      ],
      "correct_index": 2,
      "explanation": "الضرب في 10 في كل لفة بيزود صفر: 1 ثم 10 ثم 100 ثم 1000."
    },
    {
      "id": "Q17",
      "concept_id": "seq17_div_2",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "متسلسلة القسمة على 2 (//)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 16\nwhile x >= 1:\n    print(x)\n    x = x // 2",
      "options": [
        "16, 8, 4, 2, 1",
        "8, 4, 2, 1",
        "16, 8, 4, 2",
        "16, 14, 12, 10"
      ],
      "correct_index": 0,
      "explanation": "بنقسم صحيح على 2 في كل لفة: 16 -> 8 -> 4 -> 2 -> 1، وبعدها 1 // 2 = 0 فتقف اللوب."
    },
    {
      "id": "Q18",
      "concept_id": "seq18_countdown_5",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "عد تنازلي بطرح 5",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من الكود ده؟",
      "code": "x = 20\nwhile x > 0:\n    print(x)\n    x = x - 5",
      "options": [
        "20, 15, 10, 5, 0",
        "20, 15, 10, 5",
        "15, 10, 5",
        "20, 10"
      ],
      "correct_index": 1,
      "explanation": "بنبدأ بـ 20 ونطرح 5 طالما x > 0، فالصفر مش هيدخل اللوب."
    },
    {
      "id": "Q19",
      "concept_id": "seq19_zero_mul_trap",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "فخ الضرب مع البداية بصفر",
      "is_essential": true,
      "type": "mcq",
      "question": "ليه الكود ده خطر وهيعمل لوب لا نهائية (Infinite Loop)؟",
      "code": "x = 0\nwhile x <= 10:\n    print(x)\n    x = x * 2",
      "options": [
        "لأن 10 كبيرة أوي",
        "عشان <= غلط",
        "عشان print جوه اللوب",
        "لأن 0 * 2 هيفضل دايماً صفر، فـ x عمرها ما هتكبر عن 10"
      ],
      "correct_index": 3,
      "explanation": "أي رقم بيتضرب في صفر بيفضل صفر! فـ x هتفضل 0 للأبد واللوب مش هتقف."
    },
    {
      "id": "Q20",
      "concept_id": "seq20_after_mul_loop",
      "part_id": "part2",
      "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
      "topic": "قيمة المتغير بعد متسلسلة الضرب",
      "is_essential": true,
      "type": "mcq",
      "question": "print(x) هنا بره اللوب: هتطبع كام في الآخر؟",
      "code": "x = 2\nwhile x < 20:\n    x = x * 2\nprint(x)",
      "options": [
        "20",
        "32",
        "16",
        "8"
      ],
      "correct_index": 1,
      "explanation": "x بتبقى 2 -> 4 -> 8 -> 16 (لسه < 20) -> 32 (تكسر الشرط وتقف اللوب وتُطبع 32)."
    },
    {
      "id": "Q21",
      "concept_id": "seq21_sum_1_to_3",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "مجموع الأرقام من 1 إلى 3",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيجمع الأرقام من 1 لـ 3 في المتغير s. هيطبع كام في الآخر؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + x\n    x = x + 1\nprint(s)",
      "options": [
        "3",
        "1",
        "4",
        "6"
      ],
      "correct_index": 3,
      "explanation": "في اللفة الأولى s = 0+1 = 1، التانية s = 1+2 = 3، التالتة s = 3+3 = 6."
    },
    {
      "id": "Q22",
      "concept_id": "seq22_sum_1_to_4",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "مجموع الأرقام من 1 إلى 4",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده هيطبع كام في النهاية؟",
      "code": "s = 0\nx = 1\nwhile x <= 4:\n    s = s + x\n    x = x + 1\nprint(s)",
      "options": [
        "10",
        "15",
        "6",
        "4"
      ],
      "correct_index": 0,
      "explanation": "هيجمع 1 + 2 + 3 + 4 = 10."
    },
    {
      "id": "Q23",
      "concept_id": "seq23_sum_even",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "مجموع متسلسلة زوجية",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا بنجمع الأعداد الزوجية 2, 4, 6. الناتج النهائي لـ s كام؟",
      "code": "s = 0\nx = 2\nwhile x <= 6:\n    s = s + x\n    x = x + 2\nprint(s)",
      "options": [
        "6",
        "8",
        "12",
        "10"
      ],
      "correct_index": 2,
      "explanation": "2 + 4 + 6 = 12."
    },
    {
      "id": "Q24",
      "concept_id": "seq24_sum_constant",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "جمع رقم ثابت في كل لفة (مثل s2p1.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "لاحظ هنا بنجمع 5 في كل لفة (s = s + 5) واللوب شغالة 3 مرات: الناتج كام؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + 5\n    x = x + 1\nprint(s)",
      "options": [
        "3",
        "15",
        "5",
        "8"
      ],
      "correct_index": 1,
      "explanation": "اللفة 1: s=5، اللفة 2: s=10، اللفة 3: s=15."
    },
    {
      "id": "Q25",
      "concept_id": "seq25_trace_print_inside",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "تتبع الطباعة داخل اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا print(s) جوه اللوب! إيه الأرقام اللي هتتطبع بالترتيب؟",
      "code": "s = 0\nx = 1\nwhile x <= 3:\n    s = s + x\n    print(s)\n    x = x + 1",
      "options": [
        "1, 3, 6",
        "1, 2, 3",
        "6 فقط",
        "0, 1, 3"
      ],
      "correct_index": 0,
      "explanation": "أول لفة s=1 وتُطبع، تاني لفة s=1+2=3 وتُطبع، تالت لفة s=3+3=6 وتُطبع."
    },
    {
      "id": "Q26",
      "concept_id": "seq26_product_seq",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "ضرب أرقام المتسلسلة (p = p * x)",
      "is_essential": true,
      "type": "mcq",
      "question": "هنا بنضرب الأرقام من 1 لـ 3 في بعض (p = p * x). الناتج كام؟",
      "code": "p = 1\nx = 1\nwhile x <= 3:\n    p = p * x\n    x = x + 1\nprint(p)",
      "options": [
        "9",
        "1",
        "6",
        "3"
      ],
      "correct_index": 2,
      "explanation": "1 * 1 = 1، ثم 1 * 2 = 2، ثم 2 * 3 = 6."
    },
    {
      "id": "Q27",
      "concept_id": "seq27_init_s_zero",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "تهيئة متغير المجموع قبل اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "ليه بنكتب s = 0 قبل ما نبدأ الـ while loop مش جواها؟",
      "code": "s = 0\nx = 1\nwhile x <= 5:\n    s = s + x\n    x = x + 1",
      "options": [
        "عشان الشكل بس",
        "بايثون بيجبرنا",
        "عشان اللوب تبقى أسرع",
        "عشان لو حطينا s = 0 جوه اللوب هيتصفر في كل لفة ومش هيجمع"
      ],
      "correct_index": 3,
      "explanation": "لو s = 0 كانت جوه اللوب، المجموع هيتصفر في كل دورة ونخسر اللي جمعناه."
    },
    {
      "id": "Q28",
      "concept_id": "seq28_start_s_10",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "البدء بمجموع غير الصفر",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز هنا: s بدأت بـ 10 مش صفر! الناتج النهائي لـ print(s) كام؟",
      "code": "s = 10\nx = 1\nwhile x <= 3:\n    s = s + x\n    x = x + 1\nprint(s)",
      "options": [
        "16",
        "10",
        "13",
        "6"
      ],
      "correct_index": 0,
      "explanation": "المجموع بدأ بـ 10، واتضاف عليه 1 + 2 + 3 = 6، فالمجموع النهائي 10 + 6 = 16."
    },
    {
      "id": "Q29",
      "concept_id": "seq29_count_steps",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "عد خطوات المتسلسلة بمتغير count",
      "is_essential": true,
      "type": "mcq",
      "question": "المتغير count هنا بيعد اللوب لفت كام مرة. هيطبع كام في الآخر؟",
      "code": "count = 0\nx = 2\nwhile x <= 8:\n    count = count + 1\n    x = x + 2\nprint(count)",
      "options": [
        "2",
        "4",
        "5",
        "8"
      ],
      "correct_index": 1,
      "explanation": "القيم هي 2, 4, 6, 8 يعني اللوب لفت 4 مرات، فـ count هيكون 4."
    },
    {
      "id": "Q30",
      "concept_id": "seq30_print_in_vs_out",
      "part_id": "part3",
      "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
      "topic": "الفرق بين print جوه اللوب وبرا اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "لو عايزين نطبع المجموع النهائي مرة واحدة بس في الآخر، نحط print(s) فين؟",
      "code": "",
      "options": [
        "مش هتفرق",
        "برا اللوب (على نفس مستوى كلمة while بدون مسافة بادئة)",
        "قبل الـ while",
        "جوه اللوب بعد s = s + x"
      ],
      "correct_index": 1,
      "explanation": "أي سطر بره اللوب (بدون مسافة بادئة) بيتنفذ مرة واحدة فقط بعد ما اللوب تخلص خالص."
    },
    {
      "id": "Q31",
      "concept_id": "seq31_break_before_print",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "إيقاف المتسلسلة بـ break قبل الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 10:\n    if x == 4:\n        break\n    print(x)\n    x = x + 1",
      "options": [
        "4 فقط",
        "1, 2, 3, 4, 5",
        "1, 2, 3",
        "1, 2, 3, 4"
      ],
      "correct_index": 2,
      "explanation": "لما x بتوصل 4، الشرط if x == 4 بيتحقق و break بتوقف اللوب قبل ما توصل لـ print(x)."
    },
    {
      "id": "Q32",
      "concept_id": "seq32_break_after_print",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "إيقاف المتسلسلة بـ break بعد الطباعة",
      "is_essential": true,
      "type": "mcq",
      "question": "ركز في مكان print(x) هنا (قبل break): إيه الأرقام اللي هتتطبع؟",
      "code": "x = 1\nwhile x <= 10:\n    print(x)\n    if x == 4:\n        break\n    x = x + 1",
      "options": [
        "4 فقط",
        "1, 2, 3",
        "1, 2, 3, 4",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 2,
      "explanation": "لما x=4 بتتطبع الأول، وبعدين الشرط x == 4 يتحقق ويكسر اللوب."
    },
    {
      "id": "Q33",
      "concept_id": "seq33_filter_even",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "طباعة الأعداد الزوجية بشرط % 2 == 0",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيمر على الأرقام من 1 لـ 6، إيه اللي هيتطبع فقط؟",
      "code": "x = 1\nwhile x <= 6:\n    if x % 2 == 0:\n        print(x)\n    x = x + 1",
      "options": [
        "2, 4, 6",
        "1, 3, 5",
        "0, 2, 4",
        "1, 2, 3, 4, 5, 6"
      ],
      "correct_index": 0,
      "explanation": "الشرط x % 2 == 0 معناه باقي القسمة على 2 يساوي صفر، وده بيتحقق للأعداد الزوجية فقط."
    },
    {
      "id": "Q34",
      "concept_id": "seq34_filter_odd",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "طباعة الأعداد الفردية بشرط % 2 != 0",
      "is_essential": true,
      "type": "mcq",
      "question": "علامة != معناها (لا يساوي): إيه اللي هيتطبع من الكود ده؟",
      "code": "x = 1\nwhile x <= 5:\n    if x % 2 != 0:\n        print(x)\n    x = x + 1",
      "options": [
        "1, 3, 5",
        "1, 2, 3, 4, 5",
        "2, 4",
        "0, 1"
      ],
      "correct_index": 0,
      "explanation": "الشرط x % 2 != 0 معناه باقي القسمة على 2 لا يساوي صفر، وده للأعداد الفردية (1, 3, 5)."
    },
    {
      "id": "Q35",
      "concept_id": "seq35_filter_mult3",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "استخراج مضاعفات الرقم 3",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 9:\n    if x % 3 == 0:\n        print(x)\n    x = x + 1",
      "options": [
        "3, 6, 9",
        "3, 9",
        "1, 3, 6, 9",
        "1, 2, 3"
      ],
      "correct_index": 0,
      "explanation": "الأرقام اللي بتقبل القسمة على 3 من 1 لـ 9 هي: 3 و 6 و 9."
    },
    {
      "id": "Q36",
      "concept_id": "seq36_stop_sum_limit",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "التوقف عند وصول المجموع لحد معين (مثل s2p2.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده بيجمع 1 + 2 + 3 + ... وبيقف أول ما s >= 6. هيطبع كام في الآخر؟",
      "code": "s = 0\nx = 1\nwhile 1 > 0:\n    s = s + x\n    if s >= 6:\n        break\n    x = x + 1\nprint(s)",
      "options": [
        "1",
        "6",
        "10",
        "3"
      ],
      "correct_index": 1,
      "explanation": "1+2+3 = 6، وأول ما s توصل 6 الشرط s >= 6 يتحقق وينفذ break ويطبع 6."
    },
    {
      "id": "Q37",
      "concept_id": "seq37_while_1_gt_0",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "استخدام while 1 > 0: مع break",
      "is_essential": true,
      "type": "mcq",
      "question": "في ملفات الحصة استخدمنا while 1 > 0: — ليه بنستخدمها وإزاي بنوقفها؟",
      "code": "x = 1\nwhile 1 > 0:\n    print(x)\n    if x == 3:\n        break\n    x = x + 1",
      "options": [
        "بتطبع 0",
        "بتلف مرة واحدة بس",
        "مش بتشتغل خالص",
        "بتعمل لوب مستمرة مش بتقف غير لما يتحقق شرط وننفذ break"
      ],
      "correct_index": 3,
      "explanation": "1 > 0 دايماً صح، فبتخلي اللوب شغالة لحد ما شرط الـ if ينفذ break."
    },
    {
      "id": "Q38",
      "concept_id": "seq38_special_value_if",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "شرط خاص وسط المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع على الشاشة من الكود ده؟",
      "code": "x = 1\nwhile x <= 3:\n    if x == 2:\n        print(\"two\")\n    else:\n        print(x)\n    x = x + 1",
      "options": [
        "1, 2, 3",
        "two فقط",
        "1, 2, two, 3",
        "1, two, 3"
      ],
      "correct_index": 3,
      "explanation": "عند 1 و 3 بيدخل else ويطبع الرقم، وعند 2 بيدخل if ويطبع كلمة two."
    },
    {
      "id": "Q39",
      "concept_id": "seq39_greater_filter",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "فلترة الأرقام الأكبر من قيمة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع من المتسلسلة دي؟",
      "code": "x = 1\nwhile x <= 8:\n    if x > 5:\n        print(x)\n    x = x + 1",
      "options": [
        "6, 7",
        "5, 6, 7, 8",
        "6, 7, 8",
        "1, 2, 3, 4, 5"
      ],
      "correct_index": 2,
      "explanation": "الأرقام من 1 لـ 8 اللي أكبر من 5 هي: 6 و 7 و 8."
    },
    {
      "id": "Q40",
      "concept_id": "seq40_indent_bug_inc",
      "part_id": "part4",
      "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
      "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
      "is_essential": true,
      "type": "mcq",
      "question": "بص على المسافات هنا: x = x + 1 محطوطة جوه الـ if! إيه اللي هيحصل؟",
      "code": "x = 1\nwhile x <= 5:\n    if x == 3:\n        x = x + 1\n    print(x)",
      "options": [
        "هيطبع 1, 2, 3, 4, 5",
        "هيطبع 3 فقط",
        "هيقف عند 3",
        "اللوب هتعلق عند 1 وتفضل تطبع 1 للأبد لأن x مش هتزيد"
      ],
      "correct_index": 3,
      "explanation": "بما أن x=1 مش بتساوي 3، سطر الزيادة مش هيتنفذ أبداً وتفضل x=1 للأبد!"
    },
    {
      "id": "Q41",
      "concept_id": "seq41_typo_while",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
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
      "concept_id": "seq42_missing_colon",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "الرمز الناقص في نهاية سطر while",
      "is_essential": true,
      "type": "typing",
      "question": "السطر ده ناقص رمز مهم في نهايته عشان اللوب تشتغل. اكتب الرمز الناقص فقط:",
      "code": "while x <= 10\n    print(x)\n    x = x + 1",
      "target_word": ":",
      "accepted_answers": [
        ":",
        "colon"
      ],
      "explanation": "كل جملة while في بايثون يجب أن تنتهي بعلامة النقطتين فوق بعض (:)."
    },
    {
      "id": "Q43",
      "concept_id": "seq43_step_missing_2",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "إكمال خطوة المتسلسلة الزوجية",
      "is_essential": true,
      "type": "typing",
      "question": "عايزين نطبع المتسلسلة: 2, 4, 6, 8 — اكتب الرقم الناقص مكان النقط (__) فقط:",
      "code": "x = 2\nwhile x <= 8:\n    print(x)\n    x = x + __",
      "target_word": "2",
      "accepted_answers": [
        "2"
      ],
      "explanation": "المتسلسلة بتزيد بمقدار 2 كل مرة، فبنكتب x = x + 2."
    },
    {
      "id": "Q44",
      "concept_id": "seq44_mul_operator",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "إكمال علامة الضرب في المتسلسلة الهندسية",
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
      "concept_id": "seq45_sub_operator",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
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
      "concept_id": "seq46_typo_break",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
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
      "concept_id": "seq47_cond_ge_countdown",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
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
      "concept_id": "seq48_fill_break",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "إكمال أمر الخروج من المتسلسلة",
      "is_essential": true,
      "type": "typing",
      "question": "عايزين اللوب تقف فوراً لما x توصل 5. اكتب الكلمة الناقصة مكان (____):",
      "code": "while x <= 10:\n    if x == 5:\n        ____\n    print(x)\n    x = x + 1",
      "target_word": "break",
      "accepted_answers": [
        "break"
      ],
      "explanation": "لإيقاف اللوب والخروج منها عند شرط معين بنكتب break."
    },
    {
      "id": "Q49",
      "concept_id": "seq49_missing_inc_line",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "اكتشاف السطر الناقص في المتسلسلة",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده هيفضل يطبع رقم 1 للأبد ومش هيوصل لـ 5! إيه السطر اللي نسيناه جوه اللوب؟",
      "code": "x = 1\nwhile x <= 5:\n    print(x)",
      "options": [
        "x = x + 1",
        "while x == 5:",
        "x = 5",
        "print(5)"
      ],
      "correct_index": 0,
      "explanation": "بدون زيادة العداد x = x + 1، قيمة x هتفضل 1 للأبد واللوب مش هتقف."
    },
    {
      "id": "Q50",
      "concept_id": "seq50_wrong_dir_countdown",
      "part_id": "part5",
      "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
      "topic": "اكتشاف خطأ اتجاه العداد في العد التنازلي",
      "is_essential": true,
      "type": "mcq",
      "question": "المبرمج عايز يعد تنازلي من 10 لـ 1، بس كتب x = x + 1 بالخطأ! إيه اللي هيحصل؟",
      "code": "x = 10\nwhile x >= 1:\n    print(x)\n    x = x + 1",
      "options": [
        "هتطبع 1 فقط",
        "x هتزيد (11, 12, 13...) والشرط هيفضل صح للأبد ومش هتقف",
        "هتعد من 10 لـ 1 عادي",
        "هتقف عند 10"
      ],
      "correct_index": 1,
      "explanation": "كل الأرقام أكبر من 10 هي كمان >= 1، فطالما x بتزيد اللوب مش هتقف أبداً! الصح x = x - 1."
    }
  ],
  "adaptive_bank": {
    "seq01_basic_0_to_5": [
      {
        "id": "Q01_alt1",
        "concept_id": "seq01_basic_0_to_5",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "طباعة متسلسلة من 0 إلى 5",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود ده، أول رقم هيتطبع على الشاشة هيكون كام؟",
        "code": "x = 0\nwhile x <= 3:\n    print(x)\n    x = x + 1",
        "options": [
          "4",
          "0",
          "3",
          "1"
        ],
        "correct_index": 1,
        "explanation": "x بدأ بصفر، و print(x) اتكتبت قبل x = x + 1، فهيتطبع 0 أول حاجة."
      },
      {
        "id": "Q01_alt2",
        "concept_id": "seq01_basic_0_to_5",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "طباعة متسلسلة من 0 إلى 5",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود ده، آخر رقم هيتطبع جوه اللوب كام؟",
        "code": "x = 1\nwhile x <= 4:\n    print(x)\n    x = x + 1",
        "options": [
          "5",
          "1",
          "4",
          "3"
        ],
        "correct_index": 2,
        "explanation": "الشرط x <= 4 بيخلي الرقم 4 يدخل اللوب ويتطبع، وبعدين x تبقى 5 فتقف اللوب."
      }
    ],
    "seq02_lt_vs_le": [
      {
        "id": "Q02_alt1",
        "concept_id": "seq02_lt_vs_le",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "الفرق بين < و <=",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
        "code": "x = 0\nwhile x < 3:\n    print(x)\n    x = x + 1",
        "options": [
          "1, 2, 3",
          "0, 3",
          "0, 1, 2, 3",
          "0, 1, 2"
        ],
        "correct_index": 3,
        "explanation": "لما x توصل 3 الشرط (3 < 3) بيبقى غلط، فبتقف اللوب عند 2."
      },
      {
        "id": "Q02_alt2",
        "concept_id": "seq02_lt_vs_le",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "الفرق بين < و <=",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نطبع الأرقام من 1 لـ 5 شاملة الرقم 5، نستخدم أي شرط؟",
        "code": "x = 1",
        "options": [
          "while x < 5:",
          "while x <= 5:",
          "while x > 5:",
          "while x == 5:"
        ],
        "correct_index": 1,
        "explanation": "علامة <= بتخلي الرقم 5 نفسه يدخل ضمن الشرط ويتطبع."
      }
    ],
    "seq03_even_seq": [
      {
        "id": "Q03_alt1",
        "concept_id": "seq03_even_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة الأعداد الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو بدأنا x = 2 وزودنا 2 كل لفة، إيه الرقم اللي هيتطبع بعد 4؟",
        "code": "x = 2\nwhile x <= 10:\n    print(x)\n    x = x + 2",
        "options": [
          "4",
          "8",
          "6",
          "5"
        ],
        "correct_index": 2,
        "explanation": "4 + 2 = 6."
      },
      {
        "id": "Q03_alt2",
        "concept_id": "seq03_even_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة الأعداد الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "كام رقم هيتطبع من الكود ده؟",
        "code": "x = 2\nwhile x <= 6:\n    print(x)\n    x = x + 2",
        "options": [
          "3 أرقام (2 و 4 و 6)",
          "رقمين بس",
          "6 أرقام",
          "4 أرقام"
        ],
        "correct_index": 0,
        "explanation": "القيم اللي هتتطبع هي 2 ثم 4 ثم 6، يعني 3 أرقام."
      }
    ],
    "seq04_odd_seq": [
      {
        "id": "Q04_alt1",
        "concept_id": "seq04_odd_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة الأعداد الفردية",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الرقم اللي هيتطبع بعد 5 في المتسلسلة: 1, 3, 5, ...؟",
        "code": "x = 1\nwhile x <= 9:\n    print(x)\n    x = x + 2",
        "options": [
          "9",
          "6",
          "8",
          "7"
        ],
        "correct_index": 3,
        "explanation": "بنزود 2 كل مرة: 5 + 2 = 7."
      },
      {
        "id": "Q04_alt2",
        "concept_id": "seq04_odd_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة الأعداد الفردية",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نطبع الأعداد الفردية (1, 3, 5, 7)، لازم نبدأ x بكام؟",
        "code": "",
        "options": [
          "x = 1 ونزود x = x + 2",
          "x = 2 ونزود x = x + 2",
          "x = 1 ونزود x = x + 1",
          "x = 0 ونزود x = x + 2"
        ],
        "correct_index": 0,
        "explanation": "البداية بـ 1 والزيادة بـ 2 بتنتج الأعداد الفردية."
      }
    ],
    "seq05_step_5": [
      {
        "id": "Q05_alt1",
        "concept_id": "seq05_step_5",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة القفز بمقدار 5",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه المتسلسلة اللي بتطلع من الكود ده؟",
        "code": "x = 0\nwhile x <= 15:\n    print(x)\n    x = x + 5",
        "options": [
          "0, 5, 10",
          "0, 5, 10, 15",
          "5, 10, 15",
          "1, 6, 11"
        ],
        "correct_index": 1,
        "explanation": "البداية من 0 والقفز بمقدار 5 حتى 15."
      },
      {
        "id": "Q05_alt2",
        "concept_id": "seq05_step_5",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة القفز بمقدار 5",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 5 وزودنا x = x + 5 لحد x < 20، آخر رقم يتطبع كام؟",
        "code": "x = 5\nwhile x < 20:\n    print(x)\n    x = x + 5",
        "options": [
          "15",
          "20",
          "25",
          "10"
        ],
        "correct_index": 0,
        "explanation": "20 مش أصغر من 20، فآخر رقم يدخل اللوب هو 15."
      }
    ],
    "seq06_after_loop_val": [
      {
        "id": "Q06_alt1",
        "concept_id": "seq06_after_loop_val",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "قيمة المتغير بعد انتهاء اللوب (مثل s3p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في كود الحصة (s3p3.py): إيه آخر قيمة بتتطبع بره اللوب؟",
        "code": "x = 0\nwhile x <= 10:\n    print(x)\n    x = x + 1\nprint(x)",
        "options": [
          "0",
          "9",
          "10",
          "11"
        ],
        "correct_index": 3,
        "explanation": "الرقم 10 يتطبع جوه اللوب ثم يزيد 1 ليصبح 11، فتقف اللوب ويُطبع 11 في السطر الأخير."
      },
      {
        "id": "Q06_alt2",
        "concept_id": "seq06_after_loop_val",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "قيمة المتغير بعد انتهاء اللوب (مثل s3p3.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه اللوب while x <= 5: بتقف لما x تبقى 6؟",
        "code": "",
        "options": [
          "عشان مفيش print",
          "عشان x بدأت بصفر",
          "لأن بايثون بيقف عند 5 دايماً",
          "لأن 6 مش أصغر من أو تساوي 5 فالشرط بقى False"
        ],
        "correct_index": 3,
        "explanation": "أول قيمة تكسر الشرط x <= 5 هي 6، وعندها تتوقف اللوب."
      }
    ],
    "seq07_step_3": [
      {
        "id": "Q07_alt1",
        "concept_id": "seq07_step_3",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة القفز بمقدار 3",
        "is_essential": true,
        "type": "mcq",
        "question": "في متسلسلة بتزود 3 كل مرة وبدأت من 1: إيه أول 3 أرقام؟",
        "code": "x = 1\nwhile x <= 7:\n    print(x)\n    x = x + 3",
        "options": [
          "1, 2, 3",
          "1, 4, 7",
          "1, 3, 6",
          "3, 6, 9"
        ],
        "correct_index": 1,
        "explanation": "1 + 3 = 4، و 4 + 3 = 7."
      },
      {
        "id": "Q07_alt2",
        "concept_id": "seq07_step_3",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "متسلسلة القفز بمقدار 3",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 3 وبنزود 3 كل لفة لحد x < 12، كام رقم هيتطبع؟",
        "code": "x = 3\nwhile x < 12:\n    print(x)\n    x = x + 3",
        "options": [
          "12 رقم",
          "3 أرقام (3, 6, 9)",
          "4 أرقام",
          "رقمين"
        ],
        "correct_index": 1,
        "explanation": "12 مش أقل من 12، فبتتطبع 3 و 6 و 9 فقط."
      }
    ],
    "seq08_order_inc_print": [
      {
        "id": "Q08_alt1",
        "concept_id": "seq08_order_inc_print",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "ترتيب الزيادة قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه أول رقم هيتطبع هنا؟",
        "code": "x = 5\nwhile x < 10:\n    x = x + 5\n    print(x)",
        "options": [
          "10",
          "15",
          "5",
          "0"
        ],
        "correct_index": 0,
        "explanation": "x بدأت بـ 5، دخلت اللوب، زادت 5 فبقت 10، وبعدين اتطبعت 10."
      },
      {
        "id": "Q08_alt2",
        "concept_id": "seq08_order_inc_print",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "ترتيب الزيادة قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عكسناهم وخلينا print(x) الأول وبعدين x = x + 1 (و x=0 و x<3)، هيطبع إيه؟",
        "code": "x = 0\nwhile x < 3:\n    print(x)\n    x = x + 1",
        "options": [
          "1, 2, 3",
          "0, 1, 2, 3",
          "0, 1, 2",
          "3"
        ],
        "correct_index": 2,
        "explanation": "هنا بيطبع القيمة الحالية الأول قبل الزيادة، فيطبع 0 ثم 1 ثم 2."
      }
    ],
    "seq09_false_start": [
      {
        "id": "Q09_alt1",
        "concept_id": "seq09_false_start",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "شرط غير محقق من البداية",
        "is_essential": true,
        "type": "mcq",
        "question": "كام مرة جملة print هتشتغل في الكود ده؟",
        "code": "x = 0\nwhile x > 5:\n    print(x)\n    x = x + 1",
        "options": [
          "مرة واحدة",
          "إلى ما لا نهاية",
          "5 مرات",
          "صفر (ولا مرة)"
        ],
        "correct_index": 3,
        "explanation": "الشرط 0 > 5 خطأ من البداية، فلا تدخل اللوب أبداً."
      },
      {
        "id": "Q09_alt2",
        "concept_id": "seq09_false_start",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "شرط غير محقق من البداية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين اللوب تشتغل على الأقل مرة واحدة، لازم إيه يتحقق في البداية؟",
        "code": "",
        "options": [
          "مش مهم الشرط",
          "لازم نبدأ بصفر",
          "لازم الشرط بتاع while يكون صحيح (True) في البداية",
          "لازم نستخدم break"
        ],
        "correct_index": 2,
        "explanation": "حلقة while تفحص الشرط أولاً، ولا تدخل إلا إذا كان True."
      }
    ],
    "seq10_plus_equal": [
      {
        "id": "Q10_alt1",
        "concept_id": "seq10_plus_equal",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "الصيغة المختصرة للزيادة (+=)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 5 ونفذنا x += 3، قيمة x هتبقى كام؟",
        "code": "",
        "options": [
          "8",
          "3",
          "53",
          "15"
        ],
        "correct_index": 0,
        "explanation": "5 + 3 = 8."
      },
      {
        "id": "Q10_alt2",
        "concept_id": "seq10_plus_equal",
        "part_id": "part1",
        "part_title": "الجزء 1: أساسيات المتسلسلات التصاعدية بالـ while",
        "topic": "الصيغة المختصرة للزيادة (+=)",
        "is_essential": true,
        "type": "mcq",
        "question": "أي سطر بيساوي نفس وظيفة x = x + 1؟",
        "code": "",
        "options": [
          "x == 1",
          "x =+ 1",
          "x + 1",
          "x += 1"
        ],
        "correct_index": 3,
        "explanation": "x += 1 هي الصيغة المختصرة القياسية لـ x = x + 1."
      }
    ],
    "seq11_countdown_1": [
      {
        "id": "Q11_alt1",
        "concept_id": "seq11_countdown_1",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة العد التنازلي (- 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو بدأنا x = 3 ونقصنا 1 لحد x >= 0، كام رقم هيتطبع؟",
        "code": "x = 3\nwhile x >= 0:\n    print(x)\n    x = x - 1",
        "options": [
          "3 أرقام (3, 2, 1)",
          "4 أرقام (3, 2, 1, 0)",
          "5 أرقام",
          "رقمين"
        ],
        "correct_index": 1,
        "explanation": "الأرقام هي 3, 2, 1, 0 يعني 4 أرقام."
      },
      {
        "id": "Q11_alt2",
        "concept_id": "seq11_countdown_1",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة العد التنازلي (- 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "في العد التنازلي من 10 إلى 1، علامة الشرط الصح هي:",
        "code": "x = 10",
        "options": [
          "while x >= 1:",
          "while x <= 1:",
          "while x < 10:",
          "while x == 1:"
        ],
        "correct_index": 0,
        "explanation": "لأن x بتقل من 10، فبتفضل >= 1 طول ما إحنا موصلناش للصفر."
      }
    ],
    "seq12_countdown_2": [
      {
        "id": "Q12_alt1",
        "concept_id": "seq12_countdown_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "عد تنازلي بالقفز 2",
        "is_essential": true,
        "type": "mcq",
        "question": "في المتسلسلة: 9, 7, 5, ... لو x بتنقص 2 كل لفة، الرقم الجاي كام؟",
        "code": "",
        "options": [
          "3",
          "4",
          "1",
          "2"
        ],
        "correct_index": 0,
        "explanation": "5 - 2 = 3."
      },
      {
        "id": "Q12_alt2",
        "concept_id": "seq12_countdown_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "عد تنازلي بالقفز 2",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الأرقام اللي هتتطبع من الكود ده؟",
        "code": "x = 6\nwhile x > 0:\n    print(x)\n    x = x - 2",
        "options": [
          "6, 4, 2, 0",
          "4, 2",
          "6, 5, 4",
          "6, 4, 2"
        ],
        "correct_index": 3,
        "explanation": "الشرط x > 0 يعني الصفر مش هيتطبع، فهيتطبع 6, 4, 2."
      }
    ],
    "seq13_mul_2": [
      {
        "id": "Q13_alt1",
        "concept_id": "seq13_mul_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة المضاعفة (x * 2)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 2 وضربناها في 2 مرتين ورا بعض، هتبقى كام؟",
        "code": "",
        "options": [
          "4",
          "8",
          "6",
          "16"
        ],
        "correct_index": 1,
        "explanation": "أول مرة 2*2=4، وتاني مرة 4*2=8."
      },
      {
        "id": "Q13_alt2",
        "concept_id": "seq13_mul_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة المضاعفة (x * 2)",
        "is_essential": true,
        "type": "mcq",
        "question": "كام رقم هيتطبع من الكود ده؟",
        "code": "x = 1\nwhile x <= 8:\n    print(x)\n    x = x * 2",
        "options": [
          "3 أرقام",
          "4 أرقام (1, 2, 4, 8)",
          "5 أرقام",
          "8 أرقام"
        ],
        "correct_index": 1,
        "explanation": "القيم هي 1 ثم 2 ثم 4 ثم 8."
      }
    ],
    "seq14_s3p4_128": [
      {
        "id": "Q14_alt1",
        "concept_id": "seq14_s3p4_128",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة الحصة (s3p4.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في نفس الكود (s3p4.py)، إيه الرقم اللي بعد 64؟",
        "code": "",
        "options": [
          "100",
          "256",
          "128",
          "66"
        ],
        "correct_index": 2,
        "explanation": "64 * 2 = 128، وبما أن الشرط <= 128 فهتتطبع 128."
      },
      {
        "id": "Q14_alt2",
        "concept_id": "seq14_s3p4_128",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة الحصة (s3p4.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "بعد ما 128 تتطبع وتضرب في 2 (تبقى 256)، اللوب هتعمل إيه؟",
        "code": "",
        "options": [
          "هتطبع 128 تاني",
          "هتقف لأن 256 أكبر من 128",
          "هترجع لـ 1",
          "هتطبع 256"
        ],
        "correct_index": 1,
        "explanation": "الشرط 256 <= 128 غلط، فتتوقف اللوب."
      }
    ],
    "seq15_mul_3": [
      {
        "id": "Q15_alt1",
        "concept_id": "seq15_mul_3",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة الضرب في 3",
        "is_essential": true,
        "type": "mcq",
        "question": "لو بدأنا x = 2 وضربنا في 3 كل لفة، تاني رقم يتطبع كام؟",
        "code": "x = 2\nwhile x <= 20:\n    print(x)\n    x = x * 3",
        "options": [
          "18",
          "5",
          "9",
          "6"
        ],
        "correct_index": 3,
        "explanation": "أول رقم 2، وتاني رقم 2 * 3 = 6."
      },
      {
        "id": "Q15_alt2",
        "concept_id": "seq15_mul_3",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة الضرب في 3",
        "is_essential": true,
        "type": "mcq",
        "question": "في المتسلسلة 1, 3, 9, 27 — كام رقم اتطبع؟",
        "code": "",
        "options": [
          "27 رقم",
          "9 أرقام",
          "3 أرقام",
          "4 أرقام"
        ],
        "correct_index": 3,
        "explanation": "اتطبعت 4 قيم: 1 و 3 و 9 و 27."
      }
    ],
    "seq16_mul_10": [
      {
        "id": "Q16_alt1",
        "concept_id": "seq16_mul_10",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة مضاعفات قوى الـ 10",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا الشرط لـ x < 1000 (بدون يساوي)، آخر رقم يتطبع كام؟",
        "code": "x = 1\nwhile x < 1000:\n    print(x)\n    x = x * 10",
        "options": [
          "999",
          "100",
          "10",
          "1000"
        ],
        "correct_index": 1,
        "explanation": "1000 مش أصغر من 1000، فبتقف عند 100."
      },
      {
        "id": "Q16_alt2",
        "concept_id": "seq16_mul_10",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة مضاعفات قوى الـ 10",
        "is_essential": true,
        "type": "mcq",
        "question": "100 * 10 يساوي كام؟",
        "code": "",
        "options": [
          "10000",
          "1000",
          "10",
          "110"
        ],
        "correct_index": 1,
        "explanation": "100 * 10 = 1000."
      }
    ],
    "seq17_div_2": [
      {
        "id": "Q17_alt1",
        "concept_id": "seq17_div_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة القسمة على 2 (//)",
        "is_essential": true,
        "type": "mcq",
        "question": "قيمة 1 // 2 (القسمة الصحيحة) في بايثون بتساوي كام؟",
        "code": "",
        "options": [
          "0",
          "0.5",
          "1",
          "2"
        ],
        "correct_index": 0,
        "explanation": "القسمة الصحيحة // بتهمل الكسر (0.5) وتطلع 0."
      },
      {
        "id": "Q17_alt2",
        "concept_id": "seq17_div_2",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "متسلسلة القسمة على 2 (//)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 8 ونفذنا x = x // 2، الناتج كام؟",
        "code": "",
        "options": [
          "16",
          "6",
          "2",
          "4"
        ],
        "correct_index": 3,
        "explanation": "8 // 2 = 4."
      }
    ],
    "seq18_countdown_5": [
      {
        "id": "Q18_alt1",
        "concept_id": "seq18_countdown_5",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "عد تنازلي بطرح 5",
        "is_essential": true,
        "type": "mcq",
        "question": "لو خلينا الشرط while x >= 0: في نفس الكود، هيتطبع إيه زيادة؟",
        "code": "",
        "options": [
          "هيتطبع -5",
          "مش هيتغير حاجة",
          "هيتطبع 0 في الآخر",
          "هيعمل خطأ"
        ],
        "correct_index": 2,
        "explanation": "علامة >= 0 بتسمح للصفر يدخل ويتطبع قبل ما ينقص ويبقى -5."
      },
      {
        "id": "Q18_alt2",
        "concept_id": "seq18_countdown_5",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "عد تنازلي بطرح 5",
        "is_essential": true,
        "type": "mcq",
        "question": "15 - 5 يساوي كام؟",
        "code": "",
        "options": [
          "3",
          "20",
          "10",
          "5"
        ],
        "correct_index": 2,
        "explanation": "15 - 5 = 10."
      }
    ],
    "seq19_zero_mul_trap": [
      {
        "id": "Q19_alt1",
        "concept_id": "seq19_zero_mul_trap",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "فخ الضرب مع البداية بصفر",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نصلح متسلسلة الضرب في 2 ومتعلقش، لازم نبدأ x بكام؟",
        "code": "",
        "options": [
          "x = 1 (أو أي رقم مش صفر)",
          "x = -0",
          "x = 0",
          "مش هتفرق"
        ],
        "correct_index": 0,
        "explanation": "في متسلسلات الضرب لازم نبدأ بـ 1 أو رقم غير الصفر عشان القيمة تتضاعف."
      },
      {
        "id": "Q19_alt2",
        "concept_id": "seq19_zero_mul_trap",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "فخ الضرب مع البداية بصفر",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x = 0 ونفذنا x = x * 5، الناتج كام؟",
        "code": "",
        "options": [
          "5",
          "0",
          "1",
          "Error"
        ],
        "correct_index": 1,
        "explanation": "0 * 5 = 0."
      }
    ],
    "seq20_after_mul_loop": [
      {
        "id": "Q20_alt1",
        "concept_id": "seq20_after_mul_loop",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "قيمة المتغير بعد متسلسلة الضرب",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه قيمة x قبل ما تتضرب وتبقى 32؟",
        "code": "",
        "options": [
          "20",
          "16",
          "8",
          "4"
        ],
        "correct_index": 1,
        "explanation": "16 * 2 = 32."
      },
      {
        "id": "Q20_alt2",
        "concept_id": "seq20_after_mul_loop",
        "part_id": "part2",
        "part_title": "الجزء 2: المتسلسلات التنازلية والضرب والقسمة",
        "topic": "قيمة المتغير بعد متسلسلة الضرب",
        "is_essential": true,
        "type": "mcq",
        "question": "هل 16 < 20 صح ولا غلط؟",
        "code": "",
        "options": [
          "غلط (False)",
          "تساوي 20",
          "خطأ برمجي",
          "صح (True)، فهتدخل اللوب وتضرب في 2 تاني"
        ],
        "correct_index": 3,
        "explanation": "16 أقل من 20 فعلاً، فبتتنفذ لفة كمان."
      }
    ],
    "seq21_sum_1_to_3": [
      {
        "id": "Q21_alt1",
        "concept_id": "seq21_sum_1_to_3",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع الأرقام من 1 إلى 3",
        "is_essential": true,
        "type": "mcq",
        "question": "1 + 2 + 3 بيساوي كام؟",
        "code": "",
        "options": [
          "4",
          "7",
          "5",
          "6"
        ],
        "correct_index": 3,
        "explanation": "مجموع 1 + 2 + 3 = 6."
      },
      {
        "id": "Q21_alt2",
        "concept_id": "seq21_sum_1_to_3",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع الأرقام من 1 إلى 3",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود السابق، السطر s = s + x وظيفته إيه؟",
        "code": "",
        "options": [
          "بيطبع s",
          "بيصفر s",
          "بيزود x بـ 1",
          "بيجمع قيمة x الحالية على المجموع s"
        ],
        "correct_index": 3,
        "explanation": "ده متغير التجميع (Accumulator) اللي بيجمع أرقام المتسلسلة."
      }
    ],
    "seq22_sum_1_to_4": [
      {
        "id": "Q22_alt1",
        "concept_id": "seq22_sum_1_to_4",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع الأرقام من 1 إلى 4",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جمعنا 1 + 2 + 3 + 4 + 5 (يعني x <= 5)، المجموع يبقى كام؟",
        "code": "",
        "options": [
          "14",
          "20",
          "15",
          "10"
        ],
        "correct_index": 2,
        "explanation": "10 + 5 = 15."
      },
      {
        "id": "Q22_alt2",
        "concept_id": "seq22_sum_1_to_4",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع الأرقام من 1 إلى 4",
        "is_essential": true,
        "type": "mcq",
        "question": "بعد ما اللوب تخلص في كود الجمع من 1 لـ 4، قيمة x نفسها هتبقى كام؟",
        "code": "",
        "options": [
          "5",
          "0",
          "4",
          "10"
        ],
        "correct_index": 0,
        "explanation": "آخر قيمة لـ x جوه اللوب كانت 4، وزادت 1 بقت 5 وكسرت الشرط."
      }
    ],
    "seq23_sum_even": [
      {
        "id": "Q23_alt1",
        "concept_id": "seq23_sum_even",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع متسلسلة زوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جمعنا بس 2 + 4 (يعني x <= 4)، الناتج كام؟",
        "code": "",
        "options": [
          "8",
          "4",
          "2",
          "6"
        ],
        "correct_index": 3,
        "explanation": "2 + 4 = 6."
      },
      {
        "id": "Q23_alt2",
        "concept_id": "seq23_sum_even",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "مجموع متسلسلة زوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو جمعنا 1 + 3 + 5 (أعداد فردية)، الناتج كام؟",
        "code": "s = 0\nx = 1\nwhile x <= 5:\n    s = s + x\n    x = x + 2\nprint(s)",
        "options": [
          "6",
          "8",
          "9",
          "5"
        ],
        "correct_index": 2,
        "explanation": "1 + 3 + 5 = 9."
      }
    ],
    "seq24_sum_constant": [
      {
        "id": "Q24_alt1",
        "concept_id": "seq24_sum_constant",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "جمع رقم ثابت في كل لفة (مثل s2p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو اللوب لفت 4 مرات وفي كل لفة بنزود 10 على s (وبدأنا s = 0)، s هتبقى كام؟",
        "code": "",
        "options": [
          "10",
          "40",
          "14",
          "4"
        ],
        "correct_index": 1,
        "explanation": "10 + 10 + 10 + 10 = 40."
      },
      {
        "id": "Q24_alt2",
        "concept_id": "seq24_sum_constant",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "جمع رقم ثابت في كل لفة (مثل s2p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في ملف الحصة (s2p1.py): s = s + x + y مع x=5 و y=10 بيزود s كام في كل لفة؟",
        "code": "",
        "options": [
          "15 في كل لفة",
          "10 بس",
          "5 بس",
          "50"
        ],
        "correct_index": 0,
        "explanation": "5 + 10 = 15 بتتضاف على s في كل لفة."
      }
    ],
    "seq25_trace_print_inside": [
      {
        "id": "Q25_alt1",
        "concept_id": "seq25_trace_print_inside",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "تتبع الطباعة داخل اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود السابق، بعد اللفة التانية قيمة s بقت كام؟",
        "code": "",
        "options": [
          "2",
          "3",
          "6",
          "1"
        ],
        "correct_index": 1,
        "explanation": "1 + 2 = 3."
      },
      {
        "id": "Q25_alt2",
        "concept_id": "seq25_trace_print_inside",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "تتبع الطباعة داخل اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "كام سطر هيتطبع على الشاشة من الكود السابق؟",
        "code": "",
        "options": [
          "3 سطور",
          "4 سطور",
          "سطر واحد",
          "6 سطور"
        ],
        "correct_index": 0,
        "explanation": "بما أن print(s) جوه اللوب واللوب بتلف 3 مرات، هتطبع 3 سطور."
      }
    ],
    "seq26_product_seq": [
      {
        "id": "Q26_alt1",
        "concept_id": "seq26_product_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "ضرب أرقام المتسلسلة (p = p * x)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو ضربنا من 1 لـ 4 (يعني 1 * 2 * 3 * 4)، الناتج كام؟",
        "code": "",
        "options": [
          "10",
          "16",
          "24",
          "12"
        ],
        "correct_index": 2,
        "explanation": "6 * 4 = 24."
      },
      {
        "id": "Q26_alt2",
        "concept_id": "seq26_product_seq",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "ضرب أرقام المتسلسلة (p = p * x)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه بدأنا p = 1 مش p = 0 في كود الضرب؟",
        "code": "",
        "options": [
          "ملهاش فرق",
          "عشان لو بدأنا بصفر أي حاجة هتضرب في صفر وتفضل صفر",
          "عشان يطبع 1",
          "عشان 1 أكبر"
        ],
        "correct_index": 1,
        "explanation": "المحايد الضربي هو 1، أما الصفر فيصفر الناتج كله."
      }
    ],
    "seq27_init_s_zero": [
      {
        "id": "Q27_alt1",
        "concept_id": "seq27_init_s_zero",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "تهيئة متغير المجموع قبل اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه اللي هيحصل لو نسينا نعرف s = 0 خالص قبل s = s + x؟",
        "code": "",
        "options": [
          "هيعتبره صفر لوحده",
          "هيطبع 1",
          "هيشتغل عادي",
          "هيعمل خطأ NameError: name 's' is not defined"
        ],
        "correct_index": 3,
        "explanation": "بايثون ميعرفش قيمة s القديمة إلا لو عرفناها الأول قبل اللوب."
      },
      {
        "id": "Q27_alt2",
        "concept_id": "seq27_init_s_zero",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "تهيئة متغير المجموع قبل اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا s = 0 جوه اللوب، الناتج النهائي هيكون:",
        "code": "x = 1\nwhile x <= 3:\n    s = 0\n    s = s + x\n    x = x + 1\nprint(s)",
        "options": [
          "3 (قيمة آخر لفة فقط)",
          "0",
          "1",
          "6"
        ],
        "correct_index": 0,
        "explanation": "في كل لفة s بتتصفر، ففي آخر لفة بتاخد قيمة 3 فقط."
      }
    ],
    "seq28_start_s_10": [
      {
        "id": "Q28_alt1",
        "concept_id": "seq28_start_s_10",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "البدء بمجموع غير الصفر",
        "is_essential": true,
        "type": "mcq",
        "question": "لو s = 5 وجمعنا عليها 2 و 4، s تبقى كام؟",
        "code": "",
        "options": [
          "11",
          "6",
          "5",
          "9"
        ],
        "correct_index": 0,
        "explanation": "5 + 2 + 4 = 11."
      },
      {
        "id": "Q28_alt2",
        "concept_id": "seq28_start_s_10",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "البدء بمجموع غير الصفر",
        "is_essential": true,
        "type": "mcq",
        "question": "لو s = 100 وطرحنا منها 10 تلات مرات (s = s - 10)، تبقى كام؟",
        "code": "",
        "options": [
          "130",
          "30",
          "90",
          "70"
        ],
        "correct_index": 3,
        "explanation": "100 - 30 = 70."
      }
    ],
    "seq29_count_steps": [
      {
        "id": "Q29_alt1",
        "concept_id": "seq29_count_steps",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "عد خطوات المتسلسلة بمتغير count",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر count = count + 1 بيزيد بمقدار كام في كل لفة؟",
        "code": "",
        "options": [
          "x",
          "8",
          "1",
          "2"
        ],
        "correct_index": 2,
        "explanation": "العداد count بيزيد 1 عشان يحسب عدد اللفات."
      },
      {
        "id": "Q29_alt2",
        "concept_id": "seq29_count_steps",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "عد خطوات المتسلسلة بمتغير count",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x بدأت من 10 ووصلت 30 بالزيادة 10 كل لفة (10, 20, 30)، count هيكون كام؟",
        "code": "",
        "options": [
          "2",
          "30",
          "10",
          "3"
        ],
        "correct_index": 3,
        "explanation": "3 قيم (10 و 20 و 30) يعني 3 لفات."
      }
    ],
    "seq30_print_in_vs_out": [
      {
        "id": "Q30_alt1",
        "concept_id": "seq30_print_in_vs_out",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "الفرق بين print جوه اللوب وبرا اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا print(s) جوه اللوب (بمسافة بادئة)، هتتطبع كام مرة؟",
        "code": "",
        "options": [
          "مع كل لفة من لفات اللوب",
          "ولا مرة",
          "قبل اللوب",
          "مرة واحدة بس في الآخر"
        ],
        "correct_index": 0,
        "explanation": "الأسطر اللي جوه اللوب بتتكرر في كل دورة."
      },
      {
        "id": "Q30_alt2",
        "concept_id": "seq30_print_in_vs_out",
        "part_id": "part3",
        "part_title": "الجزء 3: تجميع المتسلسلات والعدادات (s = s + x)",
        "topic": "الفرق بين print جوه اللوب وبرا اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود ده، كلمة Done هتتطبع كام مرة؟\nx=1\nwhile x<=3:\n    x+=1\nprint('Done')",
        "code": "",
        "options": [
          "3 مرات",
          "4 مرات",
          "مرة واحدة فقط بعد انتهاء اللوب",
          "مش هتتطبع"
        ],
        "correct_index": 2,
        "explanation": "لأن print('Done') على أول السطر بره اللوب."
      }
    ],
    "seq31_break_before_print": [
      {
        "id": "Q31_alt1",
        "concept_id": "seq31_break_before_print",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "إيقاف المتسلسلة بـ break قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "هل الرقم 4 هيتطبع في الكود السابق؟",
        "code": "",
        "options": [
          "هيتطبع مرتين",
          "هيعمل خطأ",
          "أيوه هيتطبع",
          "لأ، لأن break جت قبل print(x)"
        ],
        "correct_index": 3,
        "explanation": "أمر break يخرج من اللوب فوراً ولا ينفذ ما بعده."
      },
      {
        "id": "Q31_alt2",
        "concept_id": "seq31_break_before_print",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "إيقاف المتسلسلة بـ break قبل الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا if x == 4 إلى if x == 2، إيه اللي هيتطبع؟",
        "code": "",
        "options": [
          "1, 2, 3",
          "2 فقط",
          "1 فقط",
          "1, 2"
        ],
        "correct_index": 2,
        "explanation": "هيطبع 1، ولما تبقى 2 هيتوقف فوراً."
      }
    ],
    "seq32_break_after_print": [
      {
        "id": "Q32_alt1",
        "concept_id": "seq32_break_after_print",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "إيقاف المتسلسلة بـ break بعد الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كان الشرط if x == 6: break بعد print(x)، آخر رقم يتطبع كام؟",
        "code": "",
        "options": [
          "10",
          "6",
          "5",
          "7"
        ],
        "correct_index": 1,
        "explanation": "هيطبع 6 وبعدين يوقف اللوب."
      },
      {
        "id": "Q32_alt2",
        "concept_id": "seq32_break_after_print",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "إيقاف المتسلسلة بـ break بعد الطباعة",
        "is_essential": true,
        "type": "mcq",
        "question": "أمر break في بايثون بيعمل إيه؟",
        "code": "",
        "options": [
          "بيرجع لأول اللوب",
          "بيخرج من اللوب نهائياً ويكمل أي كود بعدها",
          "بيوقف الكمبيوتر",
          "بيمسح المتغير"
        ],
        "correct_index": 1,
        "explanation": "break بينهي حلقة التكرار فوراً."
      }
    ],
    "seq33_filter_even": [
      {
        "id": "Q33_alt1",
        "concept_id": "seq33_filter_even",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "طباعة الأعداد الزوجية بشرط % 2 == 0",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج 4 % 2 في بايثون بيساوي كام؟",
        "code": "",
        "options": [
          "0",
          "4",
          "1",
          "2"
        ],
        "correct_index": 0,
        "explanation": "4 تقبل القسمة على 2 بدون باقي، فالناتج 0."
      },
      {
        "id": "Q33_alt2",
        "concept_id": "seq33_filter_even",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "طباعة الأعداد الزوجية بشرط % 2 == 0",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج 5 % 2 في بايثون بيساوي كام؟",
        "code": "",
        "options": [
          "0",
          "2.5",
          "1",
          "2"
        ],
        "correct_index": 2,
        "explanation": "5 على 2 فيها 2 ويتبقى 1."
      }
    ],
    "seq34_filter_odd": [
      {
        "id": "Q34_alt1",
        "concept_id": "seq34_filter_odd",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "طباعة الأعداد الفردية بشرط % 2 != 0",
        "is_essential": true,
        "type": "mcq",
        "question": "الرمز != في بايثون معناه إيه؟",
        "code": "",
        "options": [
          "أصغر من",
          "يساوي تقريباً",
          "أكبر من",
          "لا يساوي (Not equal)"
        ],
        "correct_index": 3,
        "explanation": "!= معناها لا يساوي."
      },
      {
        "id": "Q34_alt2",
        "concept_id": "seq34_filter_odd",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "طباعة الأعداد الفردية بشرط % 2 != 0",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود السابق، لما كانت x = 4، هل اتطبعت؟",
        "code": "",
        "options": [
          "اللوب وقفت",
          "اتطبعت مرتين",
          "لأ، لأن 4 % 2 بيساوي 0 فالشرط متحققش",
          "أيوه اتطبعت"
        ],
        "correct_index": 2,
        "explanation": "4 عدد زوجي فمش هيحقق الشرط."
      }
    ],
    "seq35_filter_mult3": [
      {
        "id": "Q35_alt1",
        "concept_id": "seq35_filter_mult3",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "استخراج مضاعفات الرقم 3",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نطبع مضاعفات الرقم 5 جوه لوب من 1 لـ 20، نكتب الشرط إزاي؟",
        "code": "",
        "options": [
          "if x / 5 == 0:",
          "if x % 5 == 0:",
          "if x + 5 == 0:",
          "if x == 5:"
        ],
        "correct_index": 1,
        "explanation": "مضاعفات أي رقم بنختبرها بباقي القسمة: x % 5 == 0."
      },
      {
        "id": "Q35_alt2",
        "concept_id": "seq35_filter_mult3",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "استخراج مضاعفات الرقم 3",
        "is_essential": true,
        "type": "mcq",
        "question": "هل 9 % 3 == 0 صح ولا غلط؟",
        "code": "",
        "options": [
          "غلط (False)",
          "خطأ",
          "بتساوي 3",
          "صح (True)"
        ],
        "correct_index": 3,
        "explanation": "9 تقبل القسمة على 3 والباقي صفر."
      }
    ],
    "seq36_stop_sum_limit": [
      {
        "id": "Q36_alt1",
        "concept_id": "seq36_stop_sum_limit",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "التوقف عند وصول المجموع لحد معين (مثل s2p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود السابق، اللوب وقفت عند قيمة x بكام؟",
        "code": "",
        "options": [
          "6",
          "4",
          "1",
          "3"
        ],
        "correct_index": 3,
        "explanation": "عند x=3 المجموع وصل 6 فوقفت اللوب."
      },
      {
        "id": "Q36_alt2",
        "concept_id": "seq36_stop_sum_limit",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "التوقف عند وصول المجموع لحد معين (مثل s2p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كان الشرط if s >= 10: break في نفس الكود، s هتقف عند كام؟",
        "code": "",
        "options": [
          "10 (لأن 1+2+3+4 = 10)",
          "15",
          "6",
          "9"
        ],
        "correct_index": 0,
        "explanation": "1+2+3+4 = 10."
      }
    ],
    "seq37_while_1_gt_0": [
      {
        "id": "Q37_alt1",
        "concept_id": "seq37_while_1_gt_0",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "استخدام while 1 > 0: مع break",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه اللي هيتطبع من الكود المكتوب فوق؟",
        "code": "x = 1\nwhile 1 > 0:\n    print(x)\n    if x == 3:\n        break\n    x = x + 1",
        "options": [
          "1, 2, 3",
          "1, 2, 3, 4",
          "هيلف للأبد",
          "1, 2"
        ],
        "correct_index": 0,
        "explanation": "هيطبع 1 ثم 2 ثم 3، وعند 3 هينفذ break ويخرج."
      },
      {
        "id": "Q37_alt2",
        "concept_id": "seq37_while_1_gt_0",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "استخدام while 1 > 0: مع break",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه البديل المشهور لـ while 1 > 0: في بايثون؟",
        "code": "",
        "options": [
          "while False:",
          "if True:",
          "while 0:",
          "while True:"
        ],
        "correct_index": 3,
        "explanation": "while True: لها نفس المعنى تماماً."
      }
    ],
    "seq38_special_value_if": [
      {
        "id": "Q38_alt1",
        "concept_id": "seq38_special_value_if",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "شرط خاص وسط المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو شيلنا else وخلينا print(x) دايماً تتطبع، عند x=2 هيطبع إيه؟",
        "code": "",
        "options": [
          "مش هيطبع حاجة",
          "هيطبع 2 بس",
          "هيطبع two بس",
          "هيطبع two وبعدها 2"
        ],
        "correct_index": 3,
        "explanation": "بدون else، الأمرين هيتنفذوا عند x=2."
      },
      {
        "id": "Q38_alt2",
        "concept_id": "seq38_special_value_if",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "شرط خاص وسط المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود الأصلي، كلمة two اتطبعت كام مرة؟",
        "code": "",
        "options": [
          "مرتين",
          "3 مرات",
          "ولا مرة",
          "مرة واحدة بس (عند x == 2)"
        ],
        "correct_index": 3,
        "explanation": "الشرط x == 2 بيتحقق مرة واحدة فقط."
      }
    ],
    "seq39_greater_filter": [
      {
        "id": "Q39_alt1",
        "concept_id": "seq39_greater_filter",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "فلترة الأرقام الأكبر من قيمة",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه الرقم 5 متطبعش في الكود السابق؟",
        "code": "",
        "options": [
          "لأن اللوب وقفت عند 4",
          "عشان 5 مش رقم",
          "لأن الشرط x > 5 معناه أكبر من 5 ومفيش يساوي",
          "خطأ في بايثون"
        ],
        "correct_index": 2,
        "explanation": "5 مش أكبر من 5، فلو عايزين نطبعها لازم x >= 5."
      },
      {
        "id": "Q39_alt2",
        "concept_id": "seq39_greater_filter",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "فلترة الأرقام الأكبر من قيمة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو غيرنا الشرط إلى if x < 3: print(x)، هيطبع إيه؟",
        "code": "",
        "options": [
          "3, 4, 5",
          "1, 2, 3",
          "0, 1, 2",
          "1, 2"
        ],
        "correct_index": 3,
        "explanation": "الأرقام من 1 لـ 8 الأصغر من 3 هي 1 و 2."
      }
    ],
    "seq40_indent_bug_inc": [
      {
        "id": "Q40_alt1",
        "concept_id": "seq40_indent_bug_inc",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نصلح الكود ده ونخلي x تزيد في كل لفة، نحط x = x + 1 فين؟",
        "code": "",
        "options": [
          "نمسحها",
          "قبل الـ while",
          "على نفس مستوى if و print(x) جوه الـ while مباشرة",
          "جوه الـ if"
        ],
        "correct_index": 2,
        "explanation": "لازم سطر زيادة العداد يكون تابعاً للـ while مباشرة مش جوه الـ if."
      },
      {
        "id": "Q40_alt2",
        "concept_id": "seq40_indent_bug_inc",
        "part_id": "part4",
        "part_title": "الجزء 4: المتسلسلات مع الشروط و break",
        "topic": "فخ وضع الزيادة جوه الـ if بالخطأ",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود المعلق ده، x فضلت بتساوي كام طول الوقت؟",
        "code": "",
        "options": [
          "5",
          "1",
          "0",
          "3"
        ],
        "correct_index": 1,
        "explanation": "بدأت بـ 1 ومقدرتش تزيد لأن الشرط x == 3 متحققش."
      }
    ],
    "seq41_typo_while": [
      {
        "id": "Q41_alt1",
        "concept_id": "seq41_typo_while",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "تصحيح كلمة while",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب كلمة while الصحيحة بالإنجليزية في المربع:",
        "code": "",
        "target_word": "while",
        "accepted_answers": [
          "while"
        ],
        "explanation": "تكتب w-h-i-l-e بحروف سمول."
      },
      {
        "id": "Q41_alt2",
        "concept_id": "seq41_typo_while",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "تصحيح كلمة while",
        "is_essential": true,
        "type": "mcq",
        "question": "أي كلمة هي الصحيحة لبداية حلقة التكرار في بايثون؟",
        "code": "",
        "options": [
          "while",
          "whle",
          "wile",
          "While"
        ],
        "correct_index": 0,
        "explanation": "في بايثون تكتب while بحروف صغيرة بالكامل."
      }
    ],
    "seq42_missing_colon": [
      {
        "id": "Q42_alt1",
        "concept_id": "seq42_missing_colon",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "الرمز الناقص في نهاية سطر while",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الرمز الإجباري في آخر سطر while x < 5 ؟",
        "code": "",
        "options": [
          ": (نقطتين فوق بعض)",
          "; (فاصلة منقوطة)",
          ".",
          "="
        ],
        "correct_index": 0,
        "explanation": "علامة النقطتين (:) ضرورية في نهاية سطر الـ while."
      },
      {
        "id": "Q42_alt2",
        "concept_id": "seq42_missing_colon",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "الرمز الناقص في نهاية سطر while",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب علامة النقطتين فوق بعض (:) في المربع:",
        "code": "",
        "target_word": ":",
        "accepted_answers": [
          ":",
          "colon"
        ],
        "explanation": "تكتب علامة (:) بالضغط على Shift + ك."
      }
    ],
    "seq43_step_missing_2": [
      {
        "id": "Q43_alt1",
        "concept_id": "seq43_step_missing_2",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال خطوة المتسلسلة الزوجية",
        "is_essential": true,
        "type": "typing",
        "question": "عايزين نطبع المتسلسلة: 5, 10, 15, 20 — اكتب الرقم الناقص مكان (__):",
        "code": "x = 5\nwhile x <= 20:\n    print(x)\n    x = x + __",
        "target_word": "5",
        "accepted_answers": [
          "5"
        ],
        "explanation": "كل رقم بيزيد 5 عن اللي قبله."
      },
      {
        "id": "Q43_alt2",
        "concept_id": "seq43_step_missing_2",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال خطوة المتسلسلة الزوجية",
        "is_essential": true,
        "type": "mcq",
        "question": "للمتسلسلة 0, 3, 6, 9 — المفروض نزود x بكام كل لفة؟",
        "code": "",
        "options": [
          "2",
          "3",
          "6",
          "1"
        ],
        "correct_index": 1,
        "explanation": "الفرق بين كل رقم والتاني هو 3."
      }
    ],
    "seq44_mul_operator": [
      {
        "id": "Q44_alt1",
        "concept_id": "seq44_mul_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال علامة الضرب في المتسلسلة الهندسية",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب رمز الضرب المستخدم في بايثون في المربع:",
        "code": "",
        "target_word": "*",
        "accepted_answers": [
          "*"
        ],
        "explanation": "رمز الضرب في بايثون هو *."
      },
      {
        "id": "Q44_alt2",
        "concept_id": "seq44_mul_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال علامة الضرب في المتسلسلة الهندسية",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر الصح لمضاعفة x بالضرب في 2 هو:",
        "code": "",
        "options": [
          "x = x x 2",
          "x = x / 2",
          "x = x * 2",
          "x = x + 2"
        ],
        "correct_index": 2,
        "explanation": "بنستخدم النجمة * للضرب."
      }
    ],
    "seq45_sub_operator": [
      {
        "id": "Q45_alt1",
        "concept_id": "seq45_sub_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال علامة الطرح في العد التنازلي",
        "is_essential": true,
        "type": "typing",
        "question": "لعمل عد تنازلي 10, 8, 6, 4 — اكتب علامة الطرح في المربع:",
        "code": "x = 10\nwhile x >= 4:\n    print(x)\n    x = x __ 2",
        "target_word": "-",
        "accepted_answers": [
          "-"
        ],
        "explanation": "بنطرح 2 في كل لفة باستخدام علامة (-)."
      },
      {
        "id": "Q45_alt2",
        "concept_id": "seq45_sub_operator",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال علامة الطرح في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا x = x + 1 بدل x = x - 1 في العد التنازلي من 5 لـ 1، إيه اللي هيحصل؟",
        "code": "",
        "options": [
          "هيعد تنازلي عادي",
          "هيقف عند 5",
          "x هتزيد للأبد ومش هتنزل للـ 1 فالوب مش هتقف",
          "هينقص 1"
        ],
        "correct_index": 2,
        "explanation": "لازم نطرح (-) عشان ننزل من 5 لـ 1."
      }
    ],
    "seq46_typo_break": [
      {
        "id": "Q46_alt1",
        "concept_id": "seq46_typo_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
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
        "concept_id": "seq46_typo_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "تصحيح كلمة break",
        "is_essential": true,
        "type": "mcq",
        "question": "أي كلمة توقف الـ while loop فوراً؟",
        "code": "",
        "options": [
          "exit_loop",
          "brek",
          "stop",
          "break"
        ],
        "correct_index": 3,
        "explanation": "أمر الإيقاف في بايثون هو break."
      }
    ],
    "seq47_cond_ge_countdown": [
      {
        "id": "Q47_alt1",
        "concept_id": "seq47_cond_ge_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "كتابة علامة الشرط للعد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "في العد التنازلي من 10 لـ 1، لو كتبنا while x <= 1: اللوب هتشتغل كام مرة؟",
        "code": "",
        "options": [
          "للأبد",
          "ولا مرة لأن 10 مش أصغر من أو تساوي 1",
          "10 مرات",
          "مرة واحدة"
        ],
        "correct_index": 1,
        "explanation": "10 <= 1 خطأ من البداية."
      },
      {
        "id": "Q47_alt2",
        "concept_id": "seq47_cond_ge_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "كتابة علامة الشرط للعد التنازلي",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب علامة (أكبر من أو يساوي) في بايثون:",
        "code": "",
        "target_word": ">=",
        "accepted_answers": [
          ">="
        ],
        "explanation": "تكتب > ثم = بدون مسافات: >="
      }
    ],
    "seq48_fill_break": [
      {
        "id": "Q48_alt1",
        "concept_id": "seq48_fill_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال أمر الخروج من المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا كلمة break جوه if x == 5:، آخر رقم يتطبع قبلها كام؟",
        "code": "",
        "options": [
          "5",
          "4",
          "6",
          "10"
        ],
        "correct_index": 1,
        "explanation": "لما x=5 بتدخل الـ if وتنفذ break قبل print(x)."
      },
      {
        "id": "Q48_alt2",
        "concept_id": "seq48_fill_break",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "إكمال أمر الخروج من المتسلسلة",
        "is_essential": true,
        "type": "typing",
        "question": "اكتب الأمر الذي يكسر حلقة while ويخرج منها:",
        "code": "",
        "target_word": "break",
        "accepted_answers": [
          "break"
        ],
        "explanation": "الأمر هو break."
      }
    ],
    "seq49_missing_inc_line": [
      {
        "id": "Q49_alt1",
        "concept_id": "seq49_missing_inc_line",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "اكتشاف السطر الناقص في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "الخطأ اللي بتفضل فيه اللوب شغالة للأبد بسبب نسيان زيادة العداد اسمه:",
        "code": "",
        "options": [
          "Type Error",
          "Break Loop",
          "Infinite Loop (لوب لا نهائية)",
          "Syntax Error"
        ],
        "correct_index": 2,
        "explanation": "تسمى حلقة لا نهائية (Infinite Loop)."
      },
      {
        "id": "Q49_alt2",
        "concept_id": "seq49_missing_inc_line",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "اكتشاف السطر الناقص في المتسلسلة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو زودنا x = x + 1 تحت print(x)، آخر رقم يتطبع كام؟",
        "code": "",
        "options": [
          "6",
          "5",
          "4",
          "1"
        ],
        "correct_index": 1,
        "explanation": "هيمشي من 1 لحد 5 ويقف."
      }
    ],
    "seq50_wrong_dir_countdown": [
      {
        "id": "Q50_alt1",
        "concept_id": "seq50_wrong_dir_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "اكتشاف خطأ اتجاه العداد في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه التصحيح السليم لسطر x = x + 1 في الكود السابق؟",
        "code": "",
        "options": [
          "x <= 1",
          "x = 1",
          "x = x - 1",
          "x = x * 1"
        ],
        "correct_index": 2,
        "explanation": "لازم ننقص 1 كل مرة: x = x - 1."
      },
      {
        "id": "Q50_alt2",
        "concept_id": "seq50_wrong_dir_countdown",
        "part_id": "part5",
        "part_title": "الجزء 5: صيد الأخطاء وكتابة كود المتسلسلات",
        "topic": "اكتشاف خطأ اتجاه العداد في العد التنازلي",
        "is_essential": true,
        "type": "mcq",
        "question": "لو x بدأت بـ 10 ونفذنا x = x - 1 مرة واحدة، هتبقى كام؟",
        "code": "",
        "options": [
          "11",
          "9",
          "1",
          "10"
        ],
        "correct_index": 1,
        "explanation": "10 - 1 = 9."
      }
    ]
  }
};
