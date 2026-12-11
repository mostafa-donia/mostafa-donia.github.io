const REVISION_DATA = {
  "version": 1,
  "description": "Genie Tech Python - Session 5 Assignment (50 Essential + 100 Adaptive, with 2 Line-by-Line Projects)",
  "essential_questions": [
    {
      "id": "Q01",
      "concept_id": "s5_01_square_seq",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "متسلسلة المربعات (c * c)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده من ملف (s5p1.py): إيه المتسلسلة اللي هتتطبع؟",
      "code": "c = 1\nwhile c <= 5:\n    print(c * c)\n    c = c + 1",
      "options": [
        "1, 2, 3, 4, 5",
        "2, 4, 6, 8, 10",
        "1, 4, 9, 16, 25",
        "1, 4, 8, 12, 16"
      ],
      "correct_index": 2,
      "explanation": "كل مرة بنضرب c في نفسها: 1*1=1، 2*2=4، 3*3=9، 4*4=16، 5*5=25."
    },
    {
      "id": "Q02",
      "concept_id": "s5_02_square_minus_2",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "متسلسلة المعادلة (c * c - 2)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الحصة (s5p1.py): إيه أول 3 أرقام هتتطبع من المعادلة c * c - 2؟",
      "code": "c = 1\nwhile c <= 10:\n    print(c * c - 2)\n    c = c + 1",
      "options": [
        "-1, 2, 7",
        "0, 2, 7",
        "1, 4, 9",
        "-2, 0, 2"
      ],
      "correct_index": 0,
      "explanation": "عند c=1: 1*1-2 = -1، عند c=2: 2*2-2 = 2، عند c=3: 3*3-2 = 7."
    },
    {
      "id": "Q03",
      "concept_id": "s5_03_square_plus_1",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "متسلسلة المعادلة (c * c + 1)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من المتسلسلة دي؟",
      "code": "c = 1\nwhile c <= 4:\n    print(c * c + 1)\n    c = c + 1",
      "options": [
        "1, 4, 9, 16",
        "2, 3, 4, 5",
        "2, 5, 10, 17",
        "1, 5, 10, 15"
      ],
      "correct_index": 2,
      "explanation": "1*1+1=2، 2*2+1=5، 3*3+1=10، 4*4+1=17."
    },
    {
      "id": "Q04",
      "concept_id": "s5_04_s5p1_max_val",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "نهاية متسلسلة s5p1.py",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود الحصة (s5p1.py) لما c توصل 10: print(c * c - 2) هتطبع كام؟",
      "code": "c = 1\nwhile c <= 10:\n    print(c * c - 2)\n    c = c + 1",
      "options": [
        "100",
        "98",
        "99",
        "18"
      ],
      "correct_index": 1,
      "explanation": "10 * 10 - 2 = 100 - 2 = 98."
    },
    {
      "id": "Q05",
      "concept_id": "s5_05_list_syntax",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "إنشاء قائمة (List) في بايثون (s4p1.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في ملف (s4p1.py): إيه الأقواس اللي بنستخدمها عشان نعمل قائمة (List) من الأسماء؟",
      "code": "names = [name1, name2, name3]",
      "options": [
        "الأقواس المعقوفة { }",
        "الأقواس الدائرية ( )",
        "الأقواس المربعة [ ]",
        "علامات التنصيص \" \""
      ],
      "correct_index": 2,
      "explanation": "في بايثون، القائمة (List) بتتعمل بالأقواس المربعة [ ]."
    },
    {
      "id": "Q06",
      "concept_id": "s5_06_random_choice",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "الاختيار العشوائي من القائمة (random.choice)",
      "is_essential": true,
      "type": "mcq",
      "question": "في ملف (s4p1.py): السطر random.choice(names) بيعمل إيه؟",
      "code": "import random\nfirst = random.choice(names)",
      "options": [
        "بيختار اسم واحد عشوائي من جوه قائمة names",
        "بيمسح اسم من القائمة",
        "بيختار رقم عشوائي من 1 لـ 100",
        "بيطبع كل الأسماء بالترتيب"
      ],
      "correct_index": 0,
      "explanation": "دالة random.choice(list) بتختار عنصر عشوائي من القائمة."
    },
    {
      "id": "Q07",
      "concept_id": "s5_07_list_index_0",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "الوصول لأول عنصر في القائمة",
      "is_essential": true,
      "type": "mcq",
      "question": "لو عندنا القائمة names = [\"ali\", \"omar\", \"sara\"]، عشان نطبع \"ali\" نكتب إيه؟",
      "code": "names = [\"ali\", \"omar\", \"sara\"]",
      "options": [
        "print(names)",
        "print(names[0])",
        "print(names[3])",
        "print(names[1])"
      ],
      "correct_index": 1,
      "explanation": "العد في قوائم بايثون بيبدأ من صفر (Index 0)، فأول عنصر هو names[0]."
    },
    {
      "id": "Q08",
      "concept_id": "s5_08_list_len",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "معرفة عدد عناصر القائمة",
      "is_essential": true,
      "type": "mcq",
      "question": "لو القائمة names فيها 5 أسماء زي في (s4p1.py)، ناتج len(names) كام؟",
      "code": "names = [name1, name2, name3, name4, name5]\nprint(len(names))",
      "options": [
        "5",
        "Error",
        "4",
        "6"
      ],
      "correct_index": 0,
      "explanation": "دالة len() بتعد عناصر القائمة وترجع عددهم وهو 5."
    },
    {
      "id": "Q09",
      "concept_id": "s5_09_fstring_two_vars",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "طباعة متغيرين بالـ f-string (s4p1.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في لعبة الصراحة (s4p1.py): لو first = \"ali\" و second = \"omar\"، السطر ده هيطبع إيه؟",
      "code": "print(f\"{first} ask {second} : Truth or Dare\")",
      "options": [
        "Error",
        "first ask second : Truth or Dare",
        "ali ask omar : Truth or Dare",
        "{first} ask {second}"
      ],
      "correct_index": 2,
      "explanation": "الـ f-string بتبدل {first} و {second} بقيمهم الحقيقية."
    },
    {
      "id": "Q10",
      "concept_id": "s5_10_empty_print",
      "part_id": "part1",
      "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
      "topic": "السطر الفاضي print() (s5p2.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في ملف (s5p2.py) كتبنا print() فاضية مرتين في أول اللوب ليه؟",
      "code": "while t > 0:\n    print()\n    print()",
      "options": [
        "ملهاش أي تأثير",
        "عشان تسيب سطرين فاضيين كمسافة شكلية قبل الرسالة",
        "عشان تمسح الشاشة",
        "عشان توقف اللوب"
      ],
      "correct_index": 1,
      "explanation": "print() بدون حاجة جواها بتطبع سطر فاضي للتنظيم."
    },
    {
      "id": "Q11",
      "concept_id": "s5_11_tries_init",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "عداد المحاولات (t = 15)",
      "is_essential": true,
      "type": "mcq",
      "question": "في لعبة التخمين (s5p2.py): السطر t = 15 و while t > 0: معناه إيه؟",
      "code": "t = 15\nwhile t > 0:\n    ...",
      "options": [
        "اللعبة هتقف بعد 15 ثانية",
        "اللاعب معاه محاولة واحدة",
        "اللاعب معاه 15 محاولة، واللوب شغالة طول ما المحاولات أكبر من صفر",
        "الرقم السري هو 15"
      ],
      "correct_index": 2,
      "explanation": "t هو عدد المحاولات المتبقية، وبما إنه بدأ بـ 15 وبينقص 1، فمعاه 15 محاولة."
    },
    {
      "id": "Q12",
      "concept_id": "s5_12_while_else_meaning",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "مفهوم while ... else (s5p2.py)",
      "is_essential": true,
      "type": "mcq",
      "question": "في كود (s5p2.py): قسم else اللي تحت الـ while بيتنفذ إمتى؟",
      "code": "while t > 0:\n    if guess == number:\n        print(\"won\")\n        break\n    t = t - 1\nelse:\n    print(\"you lose\")",
      "options": [
        "فقط لو الـ 15 محاولة خلصوا واللاعب مكسبش (يعني اللوب خلصت من غير break)",
        "في أول لفة",
        "دايماً حتى لو اللاعب كسب",
        "أول ما اللاعب يكسب"
      ],
      "correct_index": 0,
      "explanation": "قاعدة بايثون: الـ else بتاعة الـ while بتشتغل فقط لو اللوب خلصت طبيعي بدون ما تتكسر بـ break."
    },
    {
      "id": "Q13",
      "concept_id": "s5_13_reveal_number",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "كشف الرقم السري عند الخسارة",
      "is_essential": true,
      "type": "mcq",
      "question": "في آخر سطرين من (s5p2.py): ليه حطينا print(number) جوه الـ else؟",
      "code": "else:\n    print(\"you lose\")\n    print(number)",
      "options": [
        "عشان لو اللاعب خسر يعرف الرقم السري كان كام",
        "عشان يمسح الرقم",
        "عشان يغشش اللاعب من الأول",
        "عشان يزود المحاولات"
      ],
      "correct_index": 0,
      "explanation": "بعد الخسارة بنطبع له الرقم السري عشان يعرفه."
    },
    {
      "id": "Q14",
      "concept_id": "s5_14_hints_bigger_smaller",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "توجيه اللاعب (try bigger / try smaller)",
      "is_essential": true,
      "type": "mcq",
      "question": "لو الرقم السري 500، واللاعب خمن 200، البرنامج هيطبع له إيه؟",
      "code": "if guess == number:\n    print(\"won\")\nelif guess < number:\n    print(\"try bigger\")\nelif guess > number:\n    print(\"try smaller\")",
      "options": [
        "won",
        "try smaller",
        "try bigger",
        "you lose"
      ],
      "correct_index": 2,
      "explanation": "200 أصغر من 500 (guess < number)، فبيقوله جرب رقم أكبر (try bigger)."
    },
    {
      "id": "Q15",
      "concept_id": "s5_15_randrange_range",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "مدى random.randrange(1, 1000)",
      "is_essential": true,
      "type": "mcq",
      "question": "السطر number = random.randrange(1, 1000) يقدر يختار أي رقم بين:",
      "code": "number = random.randrange(1, 1000)",
      "options": [
        "1 و 1000",
        "1 و 999",
        "100 و 1000",
        "0 و 1000"
      ],
      "correct_index": 1,
      "explanation": "randrange(1, 1000) بتختار من البداية 1 وحتى قبل النهاية بواحد (999)."
    },
    {
      "id": "Q16",
      "concept_id": "s5_16_t_dec_placement",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "مكان إنقاص المحاولة (t = t - 1)",
      "is_essential": true,
      "type": "mcq",
      "question": "لو نسينا نكتب t = t - 1 في كود (s5p2.py)، إيه اللي هيحصل؟",
      "code": "",
      "options": [
        "هيعمل خطأ SyntaxError",
        "المحاولات هتفضل 15 للأبد واللاعب مش هيخسر أبداً",
        "اللاعب هيكسب فوراً",
        "الرقم هينقص لوحده"
      ],
      "correct_index": 1,
      "explanation": "بدون t = t - 1 قيمة t هتفضل 15 والشرط t > 0 مش هيبقى False أبداً."
    },
    {
      "id": "Q17",
      "concept_id": "s5_17_int_guess_needed",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "أهمية int(input()) في لعبة التخمين",
      "is_essential": true,
      "type": "mcq",
      "question": "في السطر guess = int(input(\"Enter a number: \"))، لو شيلنا int() إيه اللي هيحصل عند المقارنة guess < number؟",
      "code": "guess = input(\"Enter a number: \")\nif guess < number:",
      "options": [
        "هيعمل خطأ TypeError لأنه مينفعش نقارن نص (str) برقم (int) بعلامة <",
        "هيطبع won",
        "هيحولها لوحده",
        "هيشتغل عادي"
      ],
      "correct_index": 0,
      "explanation": "لازم نحول التخمين لـ int عشان نقدر نقارنه مع number بـ < و >."
    },
    {
      "id": "Q18",
      "concept_id": "s5_18_indent_else_while",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "محاذاة else بتاعة while",
      "is_essential": true,
      "type": "mcq",
      "question": "في (s5p2.py)، كلمة else بتتكتب على نفس مستوى محاذاة مين؟",
      "code": "while t > 0:\n    ...\nelse:\n    print(\"you lose\")",
      "options": [
        "مش مهمة المحاذاة",
        "جوه الـ while على نفس مستوى if",
        "على نفس مستوى كلمة while (في أول السطر)",
        "جوه الـ if"
      ],
      "correct_index": 2,
      "explanation": "لأنها else الخاصة بالـ while مش بالـ if، لازم تكون على نفس عمود while."
    },
    {
      "id": "Q19",
      "concept_id": "s5_19_last_try_t1",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "آخر محاولة في اللعبة",
      "is_essential": true,
      "type": "mcq",
      "question": "لما t تبقى 1، والرسالة تطبع you have 1 tries، واللاعب يكتب رقم غلط: t بتبقى كام بعدها؟",
      "code": "while t > 0:\n    ...\n    t = t - 1",
      "options": [
        "-1",
        "15",
        "0، فتقف اللوب ويدخل على else يطبع you lose",
        "1"
      ],
      "correct_index": 2,
      "explanation": "1 - 1 = 0، والشرط 0 > 0 غلط فبتخلص اللوب."
    },
    {
      "id": "Q20",
      "concept_id": "s5_20_break_exit_loop",
      "part_id": "part2",
      "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
      "topic": "دور break في إيقاف اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "في (s5p2.py): إيه السطر اللي بيمنع اللعبة تكمل لو اللاعب كسب من تاني محاولة؟",
      "code": "if guess == number:\n    print(\"won\")\n    break",
      "options": [
        "break",
        "continue",
        "else:",
        "t = t - 1"
      ],
      "correct_index": 0,
      "explanation": "أمر break بيكسر الـ while loop في نفس اللحظة."
    },
    {
      "id": "Q21",
      "concept_id": "s5_21_for_range_1_11",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "كود الحصة (s5p3.py): range(1, 11)",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده من ملف (s5p3.py): هيطبع الأرقام من كام لكام؟",
      "code": "for n in range(1, 11):\n    print(n)",
      "options": [
        "من 1 إلى 10",
        "من 0 إلى 11",
        "من 1 إلى 11",
        "من 0 إلى 10"
      ],
      "correct_index": 0,
      "explanation": "دالة range(1, 11) بتبدأ من 1 وتقف قبل 11 بواحد، يعني من 1 لـ 10."
    },
    {
      "id": "Q22",
      "concept_id": "s5_22_range_single_arg",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "دالة range برقم واحد range(5)",
      "is_essential": true,
      "type": "mcq",
      "question": "لو كتبنا رقم واحد بس جوه range بالشكل ده، هيطبع إيه؟",
      "code": "for n in range(5):\n    print(n)",
      "options": [
        "1, 2, 3, 4, 5",
        "0, 1, 2, 3, 4",
        "0, 1, 2, 3, 4, 5",
        "5 فقط"
      ],
      "correct_index": 1,
      "explanation": "لما نكتب رقم واحد range(5)، بايثون بيبدأ من 0 ويقف قبل 5: 0, 1, 2, 3, 4."
    },
    {
      "id": "Q23",
      "concept_id": "s5_23_range_step",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "القفز (Step) في دالة range",
      "is_essential": true,
      "type": "mcq",
      "question": "الرقم التالت (2) في range(0, 10, 2) معناه إيه؟ وهيطبع إيه؟",
      "code": "for n in range(0, 10, 2):\n    print(n)",
      "options": [
        "بيطبع 2 بس",
        "بيطبع من 0 لـ 10",
        "بيقفز بـ 2 كل مرة، فيطبع: 0, 2, 4, 6, 8",
        "بيطبع 0, 2, 4, 6, 8, 10"
      ],
      "correct_index": 2,
      "explanation": "range(بداية, نهاية, خطوة): يبدأ 0، يقف قبل 10، ويزيد 2 كل مرة."
    },
    {
      "id": "Q24",
      "concept_id": "s5_24_for_vs_while",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "الفرق بين for و while",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الميزة اللي في for n in range(1, 11): مش محتاجين نكتبها بإيدنا زي while؟",
      "code": "",
      "options": [
        "إن for مبتحتاجش :",
        "إن for ملهاش متغير",
        "إن for مبتعملش تكرار",
        "إن الـ for بتزود المتغير n لوحدها تلقائياً ومش محتاجة n = n + 1"
      ],
      "correct_index": 3,
      "explanation": "في for loop التزايد تلقائي عبر range، عكس while اللي لازم نكتب فيها c = c + 1."
    },
    {
      "id": "Q25",
      "concept_id": "s5_25_for_list",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "تكرار for على قائمة (List)",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه اللي هيتطبع لما نعمل for loop على قائمة بالشكل ده؟",
      "code": "names = [\"ali\", \"omar\"]\nfor x in names:\n    print(x)",
      "options": [
        "Error",
        "names",
        "0 ثم 1",
        "ali ثم omar"
      ],
      "correct_index": 3,
      "explanation": "الـ for بتمسك كل عنصر في القائمة بالترتيب وتطبعه."
    },
    {
      "id": "Q26",
      "concept_id": "s5_26_for_repeat_msg",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "تكرار رسالة بـ for",
      "is_essential": true,
      "type": "mcq",
      "question": "كام مرة كلمة \"Hi\" هتتطبع من الكود ده؟",
      "code": "for i in range(4):\n    print(\"Hi\")",
      "options": [
        "مرة واحدة",
        "4 مرات",
        "3 مرات",
        "5 مرات"
      ],
      "correct_index": 1,
      "explanation": "range(4) بتلف 4 لفات (0, 1, 2, 3) فبتطبع Hi 4 مرات."
    },
    {
      "id": "Q27",
      "concept_id": "s5_27_for_sum",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "الجمع باستخدام for و range",
      "is_essential": true,
      "type": "mcq",
      "question": "الكود ده هيطبع كام في الآخر؟",
      "code": "s = 0\nfor n in range(1, 4):\n    s = s + n\nprint(s)",
      "options": [
        "10",
        "4",
        "6",
        "3"
      ],
      "correct_index": 2,
      "explanation": "range(1, 4) هي 1, 2, 3، ومجموعهم 1 + 2 + 3 = 6."
    },
    {
      "id": "Q28",
      "concept_id": "s5_28_for_squares",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "تحويل متسلسلة المربعات إلى for",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الأرقام اللي هتتطبع من الكود ده؟",
      "code": "for c in range(1, 4):\n    print(c * c)",
      "options": [
        "1, 2, 3",
        "1, 4, 9, 16",
        "2, 4, 6",
        "1, 4, 9"
      ],
      "correct_index": 3,
      "explanation": "range(1, 4) بتدي 1, 2, 3 ومربعاتهم هي 1, 4, 9."
    },
    {
      "id": "Q29",
      "concept_id": "s5_29_for_countdown",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "العد التنازلي بـ range",
      "is_essential": true,
      "type": "mcq",
      "question": "لما الخطوة تكون بالسالب (-1) في range(5, 0, -1)، الكود هيطبع إيه؟",
      "code": "for n in range(5, 0, -1):\n    print(n)",
      "options": [
        "5, 4, 3, 2, 1, 0",
        "5, 4, 3, 2, 1",
        "1, 2, 3, 4, 5",
        "مش هيطبع حاجة"
      ],
      "correct_index": 1,
      "explanation": "يبدأ من 5 وينقص 1 كل مرة ويقف قبل الصفر (عند 1)."
    },
    {
      "id": "Q30",
      "concept_id": "s5_30_for_keyword_in",
      "part_id": "part3",
      "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
      "topic": "صيغة جملة for الصحيحة",
      "is_essential": true,
      "type": "mcq",
      "question": "إيه الكلمة الناقصة في جملة for دي: for n __ range(1, 11):؟",
      "code": "for n __ range(1, 11):",
      "options": [
        "in",
        "from",
        "to",
        "on"
      ],
      "correct_index": 0,
      "explanation": "الصيغة الثابتة في بايثون هي: for variable in sequence:."
    },
    {
      "id": "Q31",
      "concept_id": "p1_01_inputs",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 1): استقبال أسماء اللاعبين",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع لعبة القرعة والصراحة - خطوة 1/10]\nالمطلوب بالعربي: \"عايزين ناخد أسماء 3 لاعبين من المستخدم ونخزنهم في p1 و p2 و p3\". أي كود هو الصح؟",
      "code": "",
      "options": [
        "p1 = int(input(\"Player 1: \"))",
        "p1 = print(\"Player 1\")\np2 = print(\"Player 2\")\np3 = print(\"Player 3\")",
        "input = p1, p2, p3",
        "p1 = input(\"Player 1: \")\np2 = input(\"Player 2: \")\np3 = input(\"Player 3: \")"
      ],
      "correct_index": 3,
      "explanation": "الأسماء نصوص، فبنستخدم input() عادية لكل لاعب ونخزنها في المتغيرات."
    },
    {
      "id": "Q32",
      "concept_id": "p1_02_make_list",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 2): تجميع الأسماء في قائمة",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 2/10]\nالمطلوب بالعربي: \"عايزين نجمع الـ 3 أسماء (p1, p2, p3) جوه قائمة واحدة اسمها players\". أي كود صح؟",
      "code": "p1 = input(\"Player 1: \")\np2 = input(\"Player 2: \")\np3 = input(\"Player 3: \")",
      "options": [
        "players = p1, p2, p3[]",
        "players = [p1, p2, p3]",
        "players = (p1 + p2 + p3)",
        "players = [\"p1\", \"p2\", \"p3\"]"
      ],
      "correct_index": 1,
      "explanation": "بنحط أسماء المتغيرات بدون علامات تنصيص جوه أقواس مربعة [ ]."
    },
    {
      "id": "Q33",
      "concept_id": "p1_03_import_random",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 3): استدعاء مكتبة العشوائية",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 3/10]\nالمطلوب بالعربي: \"عشان نقدر نختار لاعب عشوائي من القائمة، لازم نستدعي مكتبة العشوائية الأول\". نكتب إيه؟",
      "code": "",
      "options": [
        "import random",
        "from players import random",
        "include random",
        "random.start()"
      ],
      "correct_index": 0,
      "explanation": "السطر القياسي لاستدعاء مكتبة العشوائية في بايثون هو import random."
    },
    {
      "id": "Q34",
      "concept_id": "p1_04_game_loop",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 4): فتح حلقة اللعبة المستمرة",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 4/10]\nالمطلوب بالعربي: \"عايزين اللعبة تفضل تلف أدوار ورا بعض متقفش بعد دور واحد\". نفتح اللوب بإيه؟",
      "code": "",
      "options": [
        "while 1 > 0:",
        "for i in range(1):",
        "if 1 > 0:",
        "while 1 < 0:"
      ],
      "correct_index": 0,
      "explanation": "while 1 > 0: (أو while True:) بتعمل لوب مستمرة للأدوار."
    },
    {
      "id": "Q35",
      "concept_id": "p1_05_pick_first",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 5): اختيار السائل عشوائياً",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 5/10]\nالمطلوب بالعربي: \"جوه اللوب: عايزين نختار اسم عشوائي من قائمة players ونخزنه في المتغير first\". نكتب إيه؟",
      "code": "while 1 > 0:",
      "options": [
        "    first = random.choice(players)",
        "    first = random.randrange(players)",
        "    first = input(\"players\")",
        "    first = players[0]"
      ],
      "correct_index": 0,
      "explanation": "random.choice(players) بتختار اسم عشوائي من القائمة."
    },
    {
      "id": "Q36",
      "concept_id": "p1_06_pick_second",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 6): اختيار المسئول عشوائياً",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 6/10]\nالمطلوب بالعربي: \"عايزين نختار اللاعب التاني عشوائياً من نفس القائمة players ونخزنه في second\". نكتب إيه؟",
      "code": "    first = random.choice(players)",
      "options": [
        "    second = first",
        "    second = players",
        "    second = random.choice(first)",
        "    second = random.choice(players)"
      ],
      "correct_index": 3,
      "explanation": "بننادي random.choice(players) مرة تانية عشان يختار اسم جديد في second."
    },
    {
      "id": "Q37",
      "concept_id": "p1_07_print_turn",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 7): طباعة الدور بالـ f-string",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 7/10]\nالمطلوب بالعربي: \"عايزين نطبع رسالة بتقول: [اسم الأول] asks [اسم التاني] : Truth or Dare\". أي سطر صح؟",
      "code": "    first = random.choice(players)\n    second = random.choice(players)",
      "options": [
        "    print(f\"{first} asks {second} : Truth or Dare\")",
        "    print(\"first asks second : Truth or Dare\")",
        "    print(f\"first asks second\")",
        "    print({first} asks {second})"
      ],
      "correct_index": 0,
      "explanation": "بنستخدم f-string ونحط أسماء المتغيرات جوه { }."
    },
    {
      "id": "Q38",
      "concept_id": "p1_08_ask_continue",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 8): سؤال اللاعبين عن الاستمرار",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 8/10]\nالمطلوب بالعربي: \"بعد كل دور عايزين نسأل المستخدم: نكمل ولا نوقف؟ ونخزن إجابته في ans\". نكتب إيه؟",
      "code": "",
      "options": [
        "    ans = int(input(\"Type stop to exit: \"))",
        "    print(\"Type stop to exit\")",
        "    ans = input(\"Type stop to exit or Enter to continue: \")",
        "    ans == input(\"stop\")"
      ],
      "correct_index": 2,
      "explanation": "بناخد الإجابة كنص بـ input() ونخزنها بـ = في ans."
    },
    {
      "id": "Q39",
      "concept_id": "p1_09_stop_check",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 9): شرط إيقاف اللعبة",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 9/10]\nالمطلوب بالعربي: \"لو المستخدم كتب كلمة stop في ans، نوقف اللعبة ونخرج من اللوب فوراً\". نكتب إيه؟",
      "code": "",
      "options": [
        "    if ans == \"stop\":\n        break",
        "    if ans = \"stop\":\n        break",
        "    if ans == stop:\n        break",
        "    while ans == \"stop\":\n        break"
      ],
      "correct_index": 0,
      "explanation": "بنقارن بـ == ونحط \"stop\" بين علامات تنصيص، وتحتها break."
    },
    {
      "id": "Q40",
      "concept_id": "p1_10_game_over_out",
      "part_id": "part4",
      "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
      "topic": "مشروع 1 (خطوة 10): رسالة النهاية بره اللوب",
      "is_essential": true,
      "type": "mcq",
      "question": "🛠️ [مشروع 1 - خطوة 10/10]\nالمطلوب بالعربي: \"عايزين بعد ما اللوب تقف خالص (بـ break)، يطبع رسالة Game Over مرة واحدة في الآخر\". أي سطر صح؟",
      "code": "while 1 > 0:\n    ...\n    if ans == \"stop\":\n        break",
      "options": [
        "    print(\"Game Over\")",
        "        print(\"Game Over\")",
        "print(\"Game Over\")",
        "print(Game Over)"
      ],
      "correct_index": 2,
      "explanation": "بدون أي مسافة بادئة (على أول السطر) عشان تتطبع بره اللوب بعد ما تخلص."
    },
    {
      "id": "Q41",
      "concept_id": "p2_01_secret_num",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 1): توليد الرقم السري",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع لعبة تخمين الرقم - خطوة 1/10]\nالمطلوب بالعربي: \"عايزين الكمبيوتر يختار رقم سري عشوائي من 1 لـ 50 ونخزنه في secret\". نكتب إيه؟",
      "code": "import random",
      "options": [
        "secret = int(input(1, 50))",
        "secret = random.choice(1, 50)",
        "secret = random.randrange(1, 51)",
        "secret = random.randrange(1, 50)"
      ],
      "correct_index": 2,
      "explanation": "عشان 50 تدخل في الاختيارات، بنكتب range(1, 51)."
    },
    {
      "id": "Q42",
      "concept_id": "p2_02_tries_var",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 2): تهيئة عدد المحاولات",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 2/10]\nالمطلوب بالعربي: \"عايزين اللاعب يكون معاه 5 محاولات بس، فنعمل متغير اسمه tries قيمته 5\". نكتب إيه؟",
      "code": "",
      "options": [
        "tries == 5",
        "while tries = 5:",
        "tries = \"5\"",
        "tries = 5"
      ],
      "correct_index": 3,
      "explanation": "بنعرف المتغير الرقمي tries = 5 بدون علامات تنصيص وبعلامة = واحدة."
    },
    {
      "id": "Q43",
      "concept_id": "p2_03_while_tries",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 3): شرط استمرار المحاولات",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 3/10]\nالمطلوب بالعربي: \"عايزين اللوب تفضل شغالة طول ما اللاعب لسه عنده محاولات (أكبر من صفر)\". نكتب إيه؟",
      "code": "tries = 5",
      "options": [
        "if tries > 0:",
        "while tries < 0:",
        "while tries == 0:",
        "while tries > 0:"
      ],
      "correct_index": 3,
      "explanation": "while tries > 0: بتشتغل لـ 5, 4, 3, 2, 1 ولما توصل 0 تقف."
    },
    {
      "id": "Q44",
      "concept_id": "p2_04_print_tries",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 4): إظهار المحاولات المتبقية",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 4/10]\nالمطلوب بالعربي: \"جوه اللوب: عايزين نطبع للمستخدم فاضل له كام محاولة بالشكل ده: You have 5 tries\". نكتب إيه؟",
      "code": "while tries > 0:",
      "options": [
        "    print(\"You have tries tries\")",
        "    input(f\"You have {tries} tries\")",
        "    print(f\"You have {tries} tries\")",
        "    print(\"You have 5 tries\")"
      ],
      "correct_index": 2,
      "explanation": "باستخدام f-string مع {tries} عشان الرقم يتحدث كل لفة (5, 4, 3...)."
    },
    {
      "id": "Q45",
      "concept_id": "p2_05_input_guess",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 5): أخذ تخمين اللاعب كرقم",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 5/10]\nالمطلوب بالعربي: \"عايزين ناخد تخمين المستخدم كرقم صحيح ونخزنه في guess\". نكتب إيه؟",
      "code": "",
      "options": [
        "    guess = print(\"Guess: \")",
        "    guess = int(input(\"Guess: \"))",
        "    int(guess) = input(\"Guess: \")",
        "    guess = input(\"Guess: \")"
      ],
      "correct_index": 1,
      "explanation": "بنستخدم int(input(...)) عشان يتحول لرقم صحيح نقدر نقارنه مع secret."
    },
    {
      "id": "Q46",
      "concept_id": "p2_06_win_break",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 6): فحص الفوز وإيقاف اللعبة",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 6/10]\nالمطلوب بالعربي: \"لو التخمين طلع بيساوي الرقم السري، نطبع won ونوقف اللوب فوراً\". أي كود صح؟",
      "code": "",
      "options": [
        "    if guess == secret:\n        print(\"won\")\n        break",
        "    if guess = secret:\n        print(\"won\")\n        break",
        "    if guess == secret:\n        print(\"won\")",
        "    elif guess == secret:\n        break"
      ],
      "correct_index": 0,
      "explanation": "مقارنة بـ == ثم طباعة won ثم break للخروج من اللعبة."
    },
    {
      "id": "Q47",
      "concept_id": "p2_07_elif_smaller",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 7): تلميح الرقم الأكبر",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 7/10]\nالمطلوب بالعربي: \"وإلا لو التخمين أصغر من الرقم السري، نطبع للمستخدم try bigger\". نكتب إيه؟",
      "code": "    if guess == secret:\n        print(\"won\")\n        break",
      "options": [
        "    elif guess < secret:\n        break",
        "    else guess < secret:\n        print(\"try bigger\")",
        "    elif guess < secret:\n        print(\"try bigger\")",
        "    elif guess > secret:\n        print(\"try bigger\")"
      ],
      "correct_index": 2,
      "explanation": "لو guess < secret (تخمينه صغير)، بنقوله try bigger (جرب أكبر)."
    },
    {
      "id": "Q48",
      "concept_id": "p2_08_elif_bigger",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 8): تلميح الرقم الأصغر",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 8/10]\nالمطلوب بالعربي: \"وإلا لو التخمين أكبر من الرقم السري، نطبع للمستخدم try smaller\". نكتب إيه؟",
      "code": "",
      "options": [
        "    else:\n        print(\"won\")",
        "    elif guess < secret:\n        print(\"try smaller\")",
        "    elif guess > secret:\n        print(\"try smaller\")",
        "    elif guess == secret:\n        print(\"try smaller\")"
      ],
      "correct_index": 2,
      "explanation": "لو guess > secret (تخمينه كبير)، بنقوله try smaller (جرب أصغر)."
    },
    {
      "id": "Q49",
      "concept_id": "p2_09_dec_tries",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 9): إنقاص عداد المحاولات",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 9/10]\nالمطلوب بالعربي: \"في نهاية كل لفة غلط، عايزين ننقص من عدد المحاولات tries بمقدار 1\". نكتب إيه وفين؟",
      "code": "while tries > 0:\n    ...\n    if guess == secret: ...\n    elif guess < secret: ...\n    elif guess > secret: ...",
      "options": [
        "tries = tries - 1   (بره الـ while خالص)",
        "        tries = tries - 1   (جوه الـ elif الأخيرة بس)",
        "    tries = tries + 1",
        "    tries = tries - 1   (جوه الـ while على نفس مستوى if/elif)"
      ],
      "correct_index": 3,
      "explanation": "لازم تكون جوه اللوب على نفس مستوى الـ if/elif عشان تنقص في كل محاولة غلط."
    },
    {
      "id": "Q50",
      "concept_id": "p2_10_while_else_lose",
      "part_id": "part5",
      "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
      "topic": "مشروع 2 (خطوة 10): رسالة الخسارة عند انتهاء المحاولات",
      "is_essential": true,
      "type": "mcq",
      "question": "🎯 [مشروع 2 - خطوة 10/10]\nالمطلوب بالعربي: \"لو الـ 5 محاولات خلصوا من غير ما يكسب (بدون break)، نطبع you lose ونكشف له الرقم السري secret\". نكتب إيه؟",
      "code": "while tries > 0:\n    ...\n    tries = tries - 1",
      "options": [
        "print(\"you lose\")",
        "else:\n    print(\"you lose\")\n    print(secret)",
        "    else:\n        print(\"you lose\")",
        "if tries == 0:\n    print(\"won\")"
      ],
      "correct_index": 1,
      "explanation": "بنستخدم else: على نفس محاذاة while عشان تتنفذ فقط لو خلصت كل المحاولات من غير break!"
    }
  ],
  "adaptive_bank": {
    "s5_01_square_seq": [
      {
        "id": "Q01_alt1",
        "concept_id": "s5_01_square_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المربعات (c * c)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو c = 6، ناتج print(c * c) هيكون كام؟",
        "code": "",
        "options": [
          "6",
          "12",
          "49",
          "36"
        ],
        "correct_index": 3,
        "explanation": "6 * 6 = 36."
      },
      {
        "id": "Q01_alt2",
        "concept_id": "s5_01_square_seq",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المربعات (c * c)",
        "is_essential": true,
        "type": "mcq",
        "question": "في المتسلسلة: 1, 4, 9, 16, 25, ... الرقم اللي بعد 25 كام؟",
        "code": "",
        "options": [
          "49",
          "30",
          "36",
          "26"
        ],
        "correct_index": 2,
        "explanation": "اللي بعد 5 هو 6، و 6 * 6 = 36."
      }
    ],
    "s5_02_square_minus_2": [
      {
        "id": "Q02_alt1",
        "concept_id": "s5_02_square_minus_2",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المعادلة (c * c - 2)",
        "is_essential": true,
        "type": "mcq",
        "question": "عند c = 4 في المعادلة c * c - 2، الناتج كام؟",
        "code": "",
        "options": [
          "6",
          "16",
          "14",
          "12"
        ],
        "correct_index": 2,
        "explanation": "4 * 4 - 2 = 16 - 2 = 14."
      },
      {
        "id": "Q02_alt2",
        "concept_id": "s5_02_square_minus_2",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المعادلة (c * c - 2)",
        "is_essential": true,
        "type": "mcq",
        "question": "عند c = 5 في المعادلة c * c - 2، الناتج كام؟",
        "code": "",
        "options": [
          "8",
          "23",
          "27",
          "25"
        ],
        "correct_index": 1,
        "explanation": "5 * 5 - 2 = 25 - 2 = 23."
      }
    ],
    "s5_03_square_plus_1": [
      {
        "id": "Q03_alt1",
        "concept_id": "s5_03_square_plus_1",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المعادلة (c * c + 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو المتسلسلة هي 2, 5, 10, 17, ... الرقم الجاي (عند c=5) كام؟",
        "code": "",
        "options": [
          "26",
          "24",
          "25",
          "20"
        ],
        "correct_index": 0,
        "explanation": "5 * 5 + 1 = 26."
      },
      {
        "id": "Q03_alt2",
        "concept_id": "s5_03_square_plus_1",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "متسلسلة المعادلة (c * c + 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر c = c + 1 في كود المتسلسلة وظيفته إيه؟",
        "code": "",
        "options": [
          "يوقف اللوب",
          "يضرب c في 2",
          "يمسح c",
          "يزود رقم الخطوة c بمقدار 1 في كل لفة"
        ],
        "correct_index": 3,
        "explanation": "c هو العداد اللي بيمشي 1, 2, 3..."
      }
    ],
    "s5_04_s5p1_max_val": [
      {
        "id": "Q04_alt1",
        "concept_id": "s5_04_s5p1_max_val",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "نهاية متسلسلة s5p1.py",
        "is_essential": true,
        "type": "mcq",
        "question": "كام رقم إجمالاً هيتطبع من كود while c <= 10: لو بدأنا c = 1؟",
        "code": "",
        "options": [
          "100 رقم",
          "10 أرقام",
          "11 رقم",
          "9 أرقام"
        ],
        "correct_index": 1,
        "explanation": "من 1 لـ 10 يعني 10 أرقام."
      },
      {
        "id": "Q04_alt2",
        "concept_id": "s5_04_s5p1_max_val",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "نهاية متسلسلة s5p1.py",
        "is_essential": true,
        "type": "mcq",
        "question": "بعد ما اللوب while c <= 10: تخلص، قيمة c هتبقى كام؟",
        "code": "",
        "options": [
          "0",
          "10",
          "98",
          "11"
        ],
        "correct_index": 3,
        "explanation": "لما c=10 زادت 1 بقت 11 وخرجت من اللوب."
      }
    ],
    "s5_05_list_syntax": [
      {
        "id": "Q05_alt1",
        "concept_id": "s5_05_list_syntax",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "إنشاء قائمة (List) في بايثون (s4p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "أي سطر بيعمل قائمة صح فيها 3 أسماء؟",
        "code": "",
        "options": [
          "names = (\"ali\", \"omar\", \"kareem\")",
          "names = [\"ali\" \"omar\"]",
          "names = \"ali\", \"omar\"",
          "names = [\"ali\", \"omar\", \"kareem\"]"
        ],
        "correct_index": 3,
        "explanation": "القائمة بتاخد [ ] وبين كل عنصر والتاني فاصلة (,)."
      },
      {
        "id": "Q05_alt2",
        "concept_id": "s5_05_list_syntax",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "إنشاء قائمة (List) في بايثون (s4p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الفاصل اللي بنحطه بين عناصر القائمة؟",
        "code": "",
        "options": [
          "علامة +",
          "النقطة .",
          "النقطتين :",
          "الفاصلة ,"
        ],
        "correct_index": 3,
        "explanation": "بنفصل بين العناصر بالفاصلة (,)."
      }
    ],
    "s5_06_random_choice": [
      {
        "id": "Q06_alt1",
        "concept_id": "s5_06_random_choice",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "الاختيار العشوائي من القائمة (random.choice)",
        "is_essential": true,
        "type": "mcq",
        "question": "قبل ما نستخدم random.choice لازم نكتب إيه في أول الكود؟",
        "code": "",
        "options": [
          "random()",
          "import random",
          "use random",
          "open random"
        ],
        "correct_index": 1,
        "explanation": "لازم نستدعي المكتبة بـ import random."
      },
      {
        "id": "Q06_alt2",
        "concept_id": "s5_06_random_choice",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "الاختيار العشوائي من القائمة (random.choice)",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه الفرق بين random.randrange(1, 10) و random.choice(names)؟",
        "code": "",
        "options": [
          "choice للأرقام فقط",
          "randrange بتختار رقم من مدى، و choice بتختار عنصر من قائمة",
          "مفيش فرق",
          "الاتنين بيختاروا أسماء"
        ],
        "correct_index": 1,
        "explanation": "randrange للأرقام، أما choice فللاختيار من قائمة (List)."
      }
    ],
    "s5_07_list_index_0": [
      {
        "id": "Q07_alt1",
        "concept_id": "s5_07_list_index_0",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "الوصول لأول عنصر في القائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "في القائمة nums = [10, 20, 30]، قيمة nums[1] كام؟",
        "code": "",
        "options": [
          "30",
          "10",
          "1",
          "20"
        ],
        "correct_index": 3,
        "explanation": "Index 0 هو 10، و Index 1 هو 20."
      },
      {
        "id": "Q07_alt2",
        "concept_id": "s5_07_list_index_0",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "الوصول لأول عنصر في القائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "أول عنصر في أي قائمة في بايثون رقمه (Index) كام؟",
        "code": "",
        "options": [
          "2",
          "1",
          "0",
          "-1"
        ],
        "correct_index": 2,
        "explanation": "دائماً الترتيب يبدأ من 0."
      }
    ],
    "s5_08_list_len": [
      {
        "id": "Q08_alt1",
        "concept_id": "s5_08_list_len",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "معرفة عدد عناصر القائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "ناتج len([\"a\", \"b\", \"c\"]) كام؟",
        "code": "",
        "options": [
          "abc",
          "3",
          "2",
          "4"
        ],
        "correct_index": 1,
        "explanation": "فيها 3 عناصر."
      },
      {
        "id": "Q08_alt2",
        "concept_id": "s5_08_list_len",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "معرفة عدد عناصر القائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "دالة len() اختصار لكلمة إيه؟",
        "code": "",
        "options": [
          "Line",
          "Loop",
          "List",
          "Length (الطول / العدد)"
        ],
        "correct_index": 3,
        "explanation": "len اختصار Length."
      }
    ],
    "s5_09_fstring_two_vars": [
      {
        "id": "Q09_alt1",
        "concept_id": "s5_09_fstring_two_vars",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "طباعة متغيرين بالـ f-string (s4p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو t = 15، السطر print(f\"you have {t} tries\") هيطبع إيه؟",
        "code": "",
        "options": [
          "you have 15 tries",
          "you have t tries",
          "15",
          "you have {t} tries"
        ],
        "correct_index": 0,
        "explanation": "بيبدل {t} بالرقم 15."
      },
      {
        "id": "Q09_alt2",
        "concept_id": "s5_09_fstring_two_vars",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "طباعة متغيرين بالـ f-string (s4p1.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "هل ينفع نستخدم نفس المتغير مرتين جوه القائمة أو نختار من القائمة مرتين زي first و second؟",
        "code": "",
        "options": [
          "لأ ممنوع",
          "أيوه عادي، random.choice ممكن تختار أي اسم في كل مرة",
          "هيختار اسم واحد",
          "هيعمل خطأ"
        ],
        "correct_index": 1,
        "explanation": "كل استدعاء لـ random.choice مستقل."
      }
    ],
    "s5_10_empty_print": [
      {
        "id": "Q10_alt1",
        "concept_id": "s5_10_empty_print",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "السطر الفاضي print() (s5p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا print() مرة واحدة بين كلمتين، هيظهر بينهم:",
        "code": "",
        "options": [
          "نجمة *",
          "خطأ",
          "مسافة واحدة",
          "سطر فاضي"
        ],
        "correct_index": 3,
        "explanation": "بتنزل سطر جديد فاضي."
      },
      {
        "id": "Q10_alt2",
        "concept_id": "s5_10_empty_print",
        "part_id": "part1",
        "part_title": "الجزء 1: المتسلسلات بالمعادلات والقوائم (Lists & random.choice)",
        "topic": "السطر الفاضي print() (s5p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "في (s4p1.py) السطر done = input(\"done or not \") وظيفته إيه؟",
        "code": "",
        "options": [
          "يستنى اللاعب يضغط Enter بعد ما يخلص دوره قبل الدور الجاي",
          "يجمع أرقام",
          "يختار لاعب",
          "يقفل اللعبة"
        ],
        "correct_index": 0,
        "explanation": "بيوقف اللوب لحظة لحد ما الدور يخلص."
      }
    ],
    "s5_11_tries_init": [
      {
        "id": "Q11_alt1",
        "concept_id": "s5_11_tries_init",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "عداد المحاولات (t = 15)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو خلينا t = 5 بدل 15، اللاعب هيكون معاه كام محاولة؟",
        "code": "",
        "options": [
          "4 محاولات",
          "5 محاولات",
          "6 محاولات",
          "15 محاولة"
        ],
        "correct_index": 1,
        "explanation": "عدد المحاولات من 5 لحد 1 هو 5 محاولات."
      },
      {
        "id": "Q11_alt2",
        "concept_id": "s5_11_tries_init",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "عداد المحاولات (t = 15)",
        "is_essential": true,
        "type": "mcq",
        "question": "في آخر كل محاولة غلط في (s5p2.py)، كتبنا t = t - 1 ليه؟",
        "code": "",
        "options": [
          "عشان نزود المحاولات",
          "عشان نغير الرقم السري",
          "عشان نطبع t",
          "عشان ننقص محاولة من رصيد اللاعب"
        ],
        "correct_index": 3,
        "explanation": "كل تخمين غلط بيقلل المحاولات 1."
      }
    ],
    "s5_12_while_else_meaning": [
      {
        "id": "Q12_alt1",
        "concept_id": "s5_12_while_else_meaning",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مفهوم while ... else (s5p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو اللاعب خمن الرقم صح ونفذ break، هل سطر print(\"you lose\") في الـ else هيتطبع؟",
        "code": "",
        "options": [
          "هيتطبع الرقم بس",
          "أيوه هيتطبع",
          "لأ، مش هيتطبع لأن break خرجت من اللوب والـ else معاً",
          "هيعمل خطأ"
        ],
        "correct_index": 2,
        "explanation": "الخروج بـ break بيتخطى قسم else تماماً."
      },
      {
        "id": "Q12_alt2",
        "concept_id": "s5_12_while_else_meaning",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مفهوم while ... else (s5p2.py)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الـ 15 محاولة خلصوا و t بقت 0 من غير ما يكسب، البرنامج هيعمل إيه؟",
        "code": "",
        "options": [
          "هيدخل الـ else ويطبع \"you lose\" والرقم السري",
          "هيفضل شغال للأبد",
          "هيبدأ من 15 تاني",
          "هيطبع won"
        ],
        "correct_index": 0,
        "explanation": "لما t توصل 0، الشرط t > 0 يبقى False فيروح لـ else."
      }
    ],
    "s5_13_reveal_number": [
      {
        "id": "Q13_alt1",
        "concept_id": "s5_13_reveal_number",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "كشف الرقم السري عند الخسارة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا print(number) في أول الكود خالص قبل الـ while، إيه المشكلة؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "هيخسر فوراً",
          "الكود مش هيشتغل",
          "اللاعب هيشوف الرقم السري قبل ما يبدأ يخمن!"
        ],
        "correct_index": 3,
        "explanation": "مينفعش نطبع الرقم السري قبل اللوب في لعبة التخمين."
      },
      {
        "id": "Q13_alt2",
        "concept_id": "s5_13_reveal_number",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "كشف الرقم السري عند الخسارة",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر print(number) بيطبع إيه؟",
        "code": "",
        "options": [
          "كلمة you lose",
          "كلمة \"number\"",
          "عدد المحاولات",
          "الرقم العشوائي المخزن في المتغير number"
        ],
        "correct_index": 3,
        "explanation": "بدون علامات تنصيص بيطبع قيمة المتغير."
      }
    ],
    "s5_14_hints_bigger_smaller": [
      {
        "id": "Q14_alt1",
        "concept_id": "s5_14_hints_bigger_smaller",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "توجيه اللاعب (try bigger / try smaller)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الرقم السري 500، واللاعب خمن 800، البرنامج هيطبع إيه؟",
        "code": "",
        "options": [
          "won",
          "try smaller",
          "Error",
          "try bigger"
        ],
        "correct_index": 1,
        "explanation": "800 أكبر من 500، فبينصحه يجرب رقم أصغر (try smaller)."
      },
      {
        "id": "Q14_alt2",
        "concept_id": "s5_14_hints_bigger_smaller",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "توجيه اللاعب (try bigger / try smaller)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو خمن 500 بالظبط، هيطبع إيه؟",
        "code": "",
        "options": [
          "you lose",
          "won ويخرج بـ break",
          "try smaller",
          "try bigger"
        ],
        "correct_index": 1,
        "explanation": "guess == number اتحققت."
      }
    ],
    "s5_15_randrange_range": [
      {
        "id": "Q15_alt1",
        "concept_id": "s5_15_randrange_range",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مدى random.randrange(1, 1000)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نختار رقم عشوائي من 1 لـ 10 (شاملة 10)، نكتب:",
        "code": "",
        "options": [
          "random.randrange(0, 9)",
          "random.randrange(1, 11)",
          "random.choice(10)",
          "random.randrange(1, 10)"
        ],
        "correct_index": 1,
        "explanation": "بنزود 1 على النهاية عشان 10 تدخل معانا: (1, 11)."
      },
      {
        "id": "Q15_alt2",
        "concept_id": "s5_15_randrange_range",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مدى random.randrange(1, 1000)",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه في لعبة التخمين عملنا number = random.randrange(1, 1000) بره اللوب مش جواها؟",
        "code": "",
        "options": [
          "عشان الرقم السري يفضل ثابت طول اللعبة وميتغيرش كل محاولة",
          "عشان اللعبة تقف",
          "ملهاش فرق",
          "عشان يطبع كل مرة"
        ],
        "correct_index": 0,
        "explanation": "لو اتعملت جوه اللوب الرقم هيتغير في كل لفة!"
      }
    ],
    "s5_16_t_dec_placement": [
      {
        "id": "Q16_alt1",
        "concept_id": "s5_16_t_dec_placement",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مكان إنقاص المحاولة (t = t - 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا t = t + 1 بالخطأ بدل t = t - 1، المحاولات هتعمل إيه؟",
        "code": "",
        "options": [
          "هتبقى صفر",
          "هتنقص",
          "هتقف عند 15",
          "هتزيد (16, 17, 18...) واللعبة مش هتخلص بالخسارة"
        ],
        "correct_index": 3,
        "explanation": "لازم ننقص (-) مش نزود (+)."
      },
      {
        "id": "Q16_alt2",
        "concept_id": "s5_16_t_dec_placement",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "مكان إنقاص المحاولة (t = t - 1)",
        "is_essential": true,
        "type": "mcq",
        "question": "الاختصار السريع لـ t = t - 1 في بايثون هو:",
        "code": "",
        "options": [
          "t --",
          "t -= 1",
          "t =- 1",
          "t - 1"
        ],
        "correct_index": 1,
        "explanation": "t -= 1 معناها نقص 1 من t."
      }
    ],
    "s5_17_int_guess_needed": [
      {
        "id": "Q17_alt1",
        "concept_id": "s5_17_int_guess_needed",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "أهمية int(input()) في لعبة التخمين",
        "is_essential": true,
        "type": "mcq",
        "question": "نوع المتغير number اللي طلع من random.randrange(1, 1000) إيه؟",
        "code": "",
        "options": [
          "int (رقم صحيح)",
          "list",
          "string (نص)",
          "float"
        ],
        "correct_index": 0,
        "explanation": "randrange بترجع رقم صحيح int."
      },
      {
        "id": "Q17_alt2",
        "concept_id": "s5_17_int_guess_needed",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "أهمية int(input()) في لعبة التخمين",
        "is_essential": true,
        "type": "mcq",
        "question": "دالة input() لوحدها بترجع إيه؟",
        "code": "",
        "options": [
          "boolean",
          "string (نص)",
          "float",
          "int"
        ],
        "correct_index": 1,
        "explanation": "input() بترجع دائماً string."
      }
    ],
    "s5_18_indent_else_while": [
      {
        "id": "Q18_alt1",
        "concept_id": "s5_18_indent_else_while",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "محاذاة else بتاعة while",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا else على نفس مستوى if/elif جوه اللوب، هتبقى تابعة لمين؟",
        "code": "",
        "options": [
          "هتبقى تابعة للـ while",
          "هتقفل البرنامج",
          "هتبقى تابعة للـ if وهتتنفذ في كل لفة!",
          "مش هتشتغل"
        ],
        "correct_index": 2,
        "explanation": "المحاذاة هي اللي بتحدد الـ else تابعة لـ if ولا while."
      },
      {
        "id": "Q18_alt2",
        "concept_id": "s5_18_indent_else_while",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "محاذاة else بتاعة while",
        "is_essential": true,
        "type": "mcq",
        "question": "كلمة else لازم تنتهي بإيه؟",
        "code": "",
        "options": [
          "بنقطتين :",
          "بقوسين ()",
          "بنقطة .",
          "بفاصلة ,"
        ],
        "correct_index": 0,
        "explanation": "else: لازم نقطتين."
      }
    ],
    "s5_19_last_try_t1": [
      {
        "id": "Q19_alt1",
        "concept_id": "s5_19_last_try_t1",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "آخر محاولة في اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو اللاعب كسب في المحاولة رقم 15 (يعني لما t == 1)، هل هيدخل على else؟",
        "code": "",
        "options": [
          "أيوه هيدخل",
          "هيكسب ويخسر مع بعض",
          "لأ، لأن break هتخرجه فوراً",
          "هيعيد اللعبة"
        ],
        "correct_index": 2,
        "explanation": "break بتمنع تنفيذ else دائماً."
      },
      {
        "id": "Q19_alt2",
        "concept_id": "s5_19_last_try_t1",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "آخر محاولة في اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "هل 0 > 0 صح ولا غلط؟",
        "code": "",
        "options": [
          "صح (True)",
          "خطأ برمجي",
          "يساوي",
          "غلط (False)"
        ],
        "correct_index": 3,
        "explanation": "الصفر مش أكبر من الصفر."
      }
    ],
    "s5_20_break_exit_loop": [
      {
        "id": "Q20_alt1",
        "concept_id": "s5_20_break_exit_loop",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "دور break في إيقاف اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "لو شيلنا break من جوه if guess == number:، إيه اللي هيحصل لما يكسب؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "هيطبع you lose فوراً",
          "هيطبع \"won\" وبعدين هيكمل يسأل عن أرقام تاني لحد ما المحاولات تخلص!",
          "هيقف برضو"
        ],
        "correct_index": 2,
        "explanation": "بدون break اللوب هتفضل تكمل لحد t=0."
      },
      {
        "id": "Q20_alt2",
        "concept_id": "s5_20_break_exit_loop",
        "part_id": "part2",
        "part_title": "الجزء 2: لعبة التخمين بالمحاولات المحدودة و while ... else",
        "topic": "دور break في إيقاف اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "كلمة break بتتكتب جوه اللوب بمسافة بادئة تحت مين هنا؟",
        "code": "",
        "options": [
          "تحت if guess == number:",
          "تحت else:",
          "بره اللوب",
          "أول سطر في الملف"
        ],
        "correct_index": 0,
        "explanation": "لازم تتنفذ فقط لما شرط الفوز يتحقق."
      }
    ],
    "s5_21_for_range_1_11": [
      {
        "id": "Q21_alt1",
        "concept_id": "s5_21_for_range_1_11",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "كود الحصة (s5p3.py): range(1, 11)",
        "is_essential": true,
        "type": "mcq",
        "question": "آخر رقم هيتطبع من range(1, 11) هو:",
        "code": "",
        "options": [
          "1",
          "10",
          "11",
          "9"
        ],
        "correct_index": 1,
        "explanation": "الرقم الأخير في range مش بيتطبع (بتقف قبله بـ 1)."
      },
      {
        "id": "Q21_alt2",
        "concept_id": "s5_21_for_range_1_11",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "كود الحصة (s5p3.py): range(1, 11)",
        "is_essential": true,
        "type": "mcq",
        "question": "أول رقم هيتطبع من range(1, 11) هو:",
        "code": "",
        "options": [
          "1",
          "0",
          "2",
          "11"
        ],
        "correct_index": 0,
        "explanation": "البداية المحددة هي 1."
      }
    ],
    "s5_22_range_single_arg": [
      {
        "id": "Q22_alt1",
        "concept_id": "s5_22_range_single_arg",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "دالة range برقم واحد range(5)",
        "is_essential": true,
        "type": "mcq",
        "question": "كام رقم هيتطبع من for n in range(5): print(n)؟",
        "code": "",
        "options": [
          "5 أرقام",
          "4 أرقام",
          "رقم واحد",
          "6 أرقام"
        ],
        "correct_index": 0,
        "explanation": "0, 1, 2, 3, 4 عددهم 5 أرقام."
      },
      {
        "id": "Q22_alt2",
        "concept_id": "s5_22_range_single_arg",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "دالة range برقم واحد range(5)",
        "is_essential": true,
        "type": "mcq",
        "question": "for n in range(3): هتطبع إيه؟",
        "code": "",
        "options": [
          "1, 2, 3",
          "0, 1, 2, 3",
          "3",
          "0, 1, 2"
        ],
        "correct_index": 3,
        "explanation": "من 0 لـ 2."
      }
    ],
    "s5_23_range_step": [
      {
        "id": "Q23_alt1",
        "concept_id": "s5_23_range_step",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "القفز (Step) في دالة range",
        "is_essential": true,
        "type": "mcq",
        "question": "for n in range(1, 10, 2): هتطبع إيه؟",
        "code": "",
        "options": [
          "1, 3, 5, 7, 9",
          "0, 2, 4",
          "1, 2, 3",
          "2, 4, 6, 8"
        ],
        "correct_index": 0,
        "explanation": "البداية 1 والزيادة 2 لحد قبل 10."
      },
      {
        "id": "Q23_alt2",
        "concept_id": "s5_23_range_step",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "القفز (Step) في دالة range",
        "is_essential": true,
        "type": "mcq",
        "question": "عايزين نطبع 5, 10, 15, 20 بـ range، نكتب:",
        "code": "",
        "options": [
          "range(5, 20, 5)",
          "range(5, 5)",
          "range(0, 20)",
          "range(5, 21, 5)"
        ],
        "correct_index": 3,
        "explanation": "عشان 20 تتطبع، النهاية لازم تكون 21."
      }
    ],
    "s5_24_for_vs_while": [
      {
        "id": "Q24_alt1",
        "concept_id": "s5_24_for_vs_while",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "الفرق بين for و while",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عندنا لعبة زي (s4p1.py) مش عارفين هتقف بعد كام دور، الأفضل نستخدم:",
        "code": "",
        "options": [
          "print بس",
          "if بس",
          "while 1 > 0: مع break",
          "range(1, 5)"
        ],
        "correct_index": 2,
        "explanation": "while ممتازة لما عدد التكرار غير معروف مسبقاً."
      },
      {
        "id": "Q24_alt2",
        "concept_id": "s5_24_for_vs_while",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "الفرق بين for و while",
        "is_essential": true,
        "type": "mcq",
        "question": "هل جملة for n in range(5): لازم تنتهي بنقطتين : في آخر السطر؟",
        "code": "",
        "options": [
          "تنتهي بـ =",
          "أيوه لازم :",
          "لأ مش لازم",
          "تنتهي بـ ;"
        ],
        "correct_index": 1,
        "explanation": "كل جمل التكرار والشرط بتنتهي بنقطتين (:)."
      }
    ],
    "s5_25_for_list": [
      {
        "id": "Q25_alt1",
        "concept_id": "s5_25_for_list",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تكرار for على قائمة (List)",
        "is_essential": true,
        "type": "mcq",
        "question": "لو القائمة فيها 4 أسماء وعملنا for x in names: print(x)، هتلف كام مرة؟",
        "code": "",
        "options": [
          "مرة واحدة",
          "3 مرات",
          "4 مرات",
          "للأبد"
        ],
        "correct_index": 2,
        "explanation": "بتلف بعدد عناصر القائمة."
      },
      {
        "id": "Q25_alt2",
        "concept_id": "s5_25_for_list",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تكرار for على قائمة (List)",
        "is_essential": true,
        "type": "mcq",
        "question": "في for x in names:، المتغير x شايل إيه في أول لفة؟",
        "code": "",
        "options": [
          "رقم 0",
          "كل القائمة",
          "آخر عنصر",
          "أول عنصر في القائمة"
        ],
        "correct_index": 3,
        "explanation": "أول لفة بياخد أول عنصر."
      }
    ],
    "s5_26_for_repeat_msg": [
      {
        "id": "Q26_alt1",
        "concept_id": "s5_26_for_repeat_msg",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تكرار رسالة بـ for",
        "is_essential": true,
        "type": "mcq",
        "question": "عايزين نطبع \"Welcome\" 10 مرات بـ for loop، نكتب:",
        "code": "",
        "options": [
          "for i in range(9):",
          "for i in range(10):",
          "for i in 10:",
          "while range(10):"
        ],
        "correct_index": 1,
        "explanation": "range(10) بتلف 10 مرات."
      },
      {
        "id": "Q26_alt2",
        "concept_id": "s5_26_for_repeat_msg",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تكرار رسالة بـ for",
        "is_essential": true,
        "type": "mcq",
        "question": "اسم المتغير بعد for (زي n أو i أو x) هل لازم يكون حرف معين؟",
        "code": "",
        "options": [
          "لازم n دايماً",
          "لأ، أي اسم متغير صحيح ينفع",
          "لازم i دايماً",
          "لازم x دايماً"
        ],
        "correct_index": 1,
        "explanation": "تقدر تسميه أي اسم يعبر عنه."
      }
    ],
    "s5_27_for_sum": [
      {
        "id": "Q27_alt1",
        "concept_id": "s5_27_for_sum",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "الجمع باستخدام for و range",
        "is_essential": true,
        "type": "mcq",
        "question": "لو خليناها range(1, 5)، المجموع s هيكون كام؟",
        "code": "",
        "options": [
          "10",
          "15",
          "6",
          "5"
        ],
        "correct_index": 0,
        "explanation": "1 + 2 + 3 + 4 = 10."
      },
      {
        "id": "Q27_alt2",
        "concept_id": "s5_27_for_sum",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "الجمع باستخدام for و range",
        "is_essential": true,
        "type": "mcq",
        "question": "هل 4 داخلة جوه range(1, 4)؟",
        "code": "",
        "options": [
          "تبدأ من 4",
          "بتقف عند 5",
          "أيوه داخلة",
          "لأ، بتقف عند 3"
        ],
        "correct_index": 3,
        "explanation": "الرقم التاني في range مستبعد."
      }
    ],
    "s5_28_for_squares": [
      {
        "id": "Q28_alt1",
        "concept_id": "s5_28_for_squares",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تحويل متسلسلة المربعات إلى for",
        "is_essential": true,
        "type": "mcq",
        "question": "عشان نطبع كود (s5p1.py) من 1 لـ 10 بـ for loop، نكتب:",
        "code": "",
        "options": [
          "for c in range(0, 10):",
          "for c in range(10):",
          "for c in range(1, 11):",
          "for c in range(1, 10):"
        ],
        "correct_index": 2,
        "explanation": "من 1 لـ 10 يعني range(1, 11)."
      },
      {
        "id": "Q28_alt2",
        "concept_id": "s5_28_for_squares",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "تحويل متسلسلة المربعات إلى for",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا for c in range(1, 4): print(c * c - 2)، أول رقم يتطبع كام؟",
        "code": "",
        "options": [
          "1",
          "2",
          "-1",
          "0"
        ],
        "correct_index": 2,
        "explanation": "1 * 1 - 2 = -1."
      }
    ],
    "s5_29_for_countdown": [
      {
        "id": "Q29_alt1",
        "concept_id": "s5_29_for_countdown",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "العد التنازلي بـ range",
        "is_essential": true,
        "type": "mcq",
        "question": "إشارة الخطوة في العد التنازلي بـ range لازم تكون:",
        "code": "",
        "options": [
          "علامة *",
          "سالبة (مثل -1 أو -2)",
          "موجبة",
          "صفر"
        ],
        "correct_index": 1,
        "explanation": "الخطوة السالبة بتنقص الرقم."
      },
      {
        "id": "Q29_alt2",
        "concept_id": "s5_29_for_countdown",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "العد التنازلي بـ range",
        "is_essential": true,
        "type": "mcq",
        "question": "for n in range(3, 0, -1): هتطبع:",
        "code": "",
        "options": [
          "0, 1, 2",
          "3, 2, 1, 0",
          "1, 2, 3",
          "3, 2, 1"
        ],
        "correct_index": 3,
        "explanation": "3 ثم 2 ثم 1."
      }
    ],
    "s5_30_for_keyword_in": [
      {
        "id": "Q30_alt1",
        "concept_id": "s5_30_for_keyword_in",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "صيغة جملة for الصحيحة",
        "is_essential": true,
        "type": "mcq",
        "question": "أي سطر مكتوب صح 100%؟",
        "code": "",
        "options": [
          "for i in range(1, 5)",
          "For i in range(1, 5):",
          "for i in range(1, 5):",
          "for i to range(1, 5):"
        ],
        "correct_index": 2,
        "explanation": "for بحروف صغيرة، كلمة in، ونقطتين : في الآخر."
      },
      {
        "id": "Q30_alt2",
        "concept_id": "s5_30_for_keyword_in",
        "part_id": "part3",
        "part_title": "الجزء 3: مقدمة في for loop ودالة range()",
        "topic": "صيغة جملة for الصحيحة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو نسينا المسافة البادئة تحت سطر for، هيحصل إيه؟",
        "code": "",
        "options": [
          "IndentationError",
          "هيوقف الكمبيوتر",
          "هيشتغل عادي",
          "هيطبع 0"
        ],
        "correct_index": 0,
        "explanation": "زي الـ if و while، لازم مسافة بادئة."
      }
    ],
    "p1_01_inputs": [
      {
        "id": "Q31_alt1",
        "concept_id": "p1_01_inputs",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 1): استقبال أسماء اللاعبين",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه محطيناش int() قبل input() هنا؟",
        "code": "",
        "options": [
          "لأن اللاعب هيكتب اسمه (حروف ونص) مش رقم",
          "عشان يطبع",
          "عشان السرعة",
          "عشان int بايظة"
        ],
        "correct_index": 0,
        "explanation": "int() للأرقام بس، الأسماء بتفضل نصوص."
      },
      {
        "id": "Q31_alt2",
        "concept_id": "p1_01_inputs",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 1): استقبال أسماء اللاعبين",
        "is_essential": true,
        "type": "mcq",
        "question": "لو عايزين نضيف لاعب رابع p4، نكتب إيه؟",
        "code": "",
        "options": [
          "p4 = \"Player 4\"",
          "p4 = input(\"Player 4: \")",
          "print(p4)",
          "input(p4)"
        ],
        "correct_index": 1,
        "explanation": "بنفس الطريقة بنطلب الاسم بـ input()."
      }
    ],
    "p1_02_make_list": [
      {
        "id": "Q32_alt1",
        "concept_id": "p1_02_make_list",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 2): تجميع الأسماء في قائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا [\"p1\", \"p2\", \"p3\"] بعلامات تنصيص، إيه اللي هيتخزن في القائمة؟",
        "code": "",
        "options": [
          "هيتخزن أسماء اللاعبين",
          "هيعمل خطأ",
          "هتبقى فاضية",
          "هيتخزن كلمة \"p1\" حرفياً مش اسم اللاعب الحقيقي!"
        ],
        "correct_index": 3,
        "explanation": "علامات التنصيص بتحولهم لنصوص حرفية بدل ما ياخد قيمة المتغير."
      },
      {
        "id": "Q32_alt2",
        "concept_id": "p1_02_make_list",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 2): تجميع الأسماء في قائمة",
        "is_essential": true,
        "type": "mcq",
        "question": "عدد العناصر في قائمة players دلوقتي كام؟",
        "code": "",
        "options": [
          "6 عناصر",
          "عنصر واحد",
          "3 عناصر",
          "0"
        ],
        "correct_index": 2,
        "explanation": "فيها p1 و p2 و p3."
      }
    ],
    "p1_03_import_random": [
      {
        "id": "Q33_alt1",
        "concept_id": "p1_03_import_random",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 3): استدعاء مكتبة العشوائية",
        "is_essential": true,
        "type": "mcq",
        "question": "مكان سطر import random يفضل يكون فين في الملف؟",
        "code": "",
        "options": [
          "جوه الـ print",
          "في آخر سطر",
          "جوه الـ if",
          "في أول الملف خالص"
        ],
        "correct_index": 3,
        "explanation": "بنحط الـ import في بداية الملف."
      },
      {
        "id": "Q33_alt2",
        "concept_id": "p1_03_import_random",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 3): استدعاء مكتبة العشوائية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو نسينا نكتب import random وحاولنا نستخدم random.choice، هيحصل إيه؟",
        "code": "",
        "options": [
          "هيطبع random",
          "خطأ NameError: name 'random' is not defined",
          "هيختار أول اسم",
          "هيشتغل عادي"
        ],
        "correct_index": 1,
        "explanation": "بايثون مش هيعرف إيه هي random من غير import."
      }
    ],
    "p1_04_game_loop": [
      {
        "id": "Q34_alt1",
        "concept_id": "p1_04_game_loop",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 4): فتح حلقة اللعبة المستمرة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو استخدمنا for i in range(1): بدل while 1 > 0:، اللعبة هتلعب كام دور؟",
        "code": "",
        "options": [
          "أدوار لا نهائية",
          "10 أدوار",
          "دور واحد بس وتخلص",
          "مش هتشتغل"
        ],
        "correct_index": 2,
        "explanation": "range(1) بتلف مرة واحدة فقط."
      },
      {
        "id": "Q34_alt2",
        "concept_id": "p1_04_game_loop",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 4): فتح حلقة اللعبة المستمرة",
        "is_essential": true,
        "type": "mcq",
        "question": "كل الأوامر اللي عايزينها تتكرر كل دور لازم تتكتب إزاي تحت while 1 > 0:؟",
        "code": "",
        "options": [
          "في ملف تاني",
          "قبل اللوب",
          "بمسافة بادئة (Indentation) جوه اللوب",
          "على أول السطر"
        ],
        "correct_index": 2,
        "explanation": "المسافة البادئة بتدخلها جوه اللوب."
      }
    ],
    "p1_05_pick_first": [
      {
        "id": "Q35_alt1",
        "concept_id": "p1_05_pick_first",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 5): اختيار السائل عشوائياً",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا first = players[0] بدل random.choice(players)، إيه اللي هيحصل؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "هيفضل يختار أول لاعب دايماً ومش هيبقى عشوائي!",
          "هيبقى عشوائي",
          "هيمسح القائمة"
        ],
        "correct_index": 1,
        "explanation": "players[0] ثابتة على أول لاعب."
      },
      {
        "id": "Q35_alt2",
        "concept_id": "p1_05_pick_first",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 5): اختيار السائل عشوائياً",
        "is_essential": true,
        "type": "mcq",
        "question": "في الكود، كلمة choice جاية من مكتبة مين؟",
        "code": "",
        "options": [
          "range",
          "random",
          "input",
          "print"
        ],
        "correct_index": 1,
        "explanation": "اسمها random.choice."
      }
    ],
    "p1_06_pick_second": [
      {
        "id": "Q36_alt1",
        "concept_id": "p1_06_pick_second",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 6): اختيار المسئول عشوائياً",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا second = first، إيه المشكلة في اللعبة؟",
        "code": "",
        "options": [
          "اللعبة هتقف",
          "هيختار لاعب تالت",
          "اللاعب هيسأل نفسه كل دور!",
          "مفيش مشكلة"
        ],
        "correct_index": 2,
        "explanation": "second هياخد نفس قيمة first بالظبط."
      },
      {
        "id": "Q36_alt2",
        "concept_id": "p1_06_pick_second",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 6): اختيار المسئول عشوائياً",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا second = players، المتغير second هيكون شايل إيه؟",
        "code": "",
        "options": [
          "صفر",
          "القائمة كلها مش اسم واحد",
          "خطأ",
          "اسم واحد عشوائي"
        ],
        "correct_index": 1,
        "explanation": "عشان نختار عنصر واحد لازم random.choice(players)."
      }
    ],
    "p1_07_print_turn": [
      {
        "id": "Q37_alt1",
        "concept_id": "p1_07_print_turn",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 7): طباعة الدور بالـ f-string",
        "is_essential": true,
        "type": "mcq",
        "question": "لو نسينا حرف f في print(\"{first} asks {second}\")، هيطبع إيه؟",
        "code": "",
        "options": [
          "مش هيطبع حاجة",
          "هيتطبع {first} asks {second} زي ما هي بالأقواس!",
          "هيعمل خطأ",
          "هيطبع الأسماء عادي"
        ],
        "correct_index": 1,
        "explanation": "بدون حرف f الأقواس {} بتتطبع كنص عادي."
      },
      {
        "id": "Q37_alt2",
        "concept_id": "p1_07_print_turn",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 7): طباعة الدور بالـ f-string",
        "is_essential": true,
        "type": "mcq",
        "question": "الأسماء اللي جوه { } لازم تطابق إيه؟",
        "code": "",
        "options": [
          "أي أسماء عشوائية",
          "أسماء ملفات",
          "أرقام",
          "أسماء المتغيرات اللي عرفناها قبلها بالظبط (first و second)"
        ],
        "correct_index": 3,
        "explanation": "لازم نفس اسم المتغير."
      }
    ],
    "p1_08_ask_continue": [
      {
        "id": "Q38_alt1",
        "concept_id": "p1_08_ask_continue",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 8): سؤال اللاعبين عن الاستمرار",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه مينفعش نستخدم int(input()) لو المستخدم هيكتب كلمة stop؟",
        "code": "",
        "options": [
          "ممكن عادي",
          "عشان تطبع أسرع",
          "عشان stop رقم",
          "لأن stop حروف ومش رقم، فـ int() هتعمل خطأ ValueError"
        ],
        "correct_index": 3,
        "explanation": "int() بتقبل أرقام فقط."
      },
      {
        "id": "Q38_alt2",
        "concept_id": "p1_08_ask_continue",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 8): سؤال اللاعبين عن الاستمرار",
        "is_essential": true,
        "type": "mcq",
        "question": "علامة = في ans = input(...) وظيفتها إيه؟",
        "code": "",
        "options": [
          "تخزين الكلمة اللي هيكتبها المستخدم جوه ans",
          "الطباعة",
          "المقارنة",
          "الإيقاف"
        ],
        "correct_index": 0,
        "explanation": "تخزين المدخل."
      }
    ],
    "p1_09_stop_check": [
      {
        "id": "Q39_alt1",
        "concept_id": "p1_09_stop_check",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 9): شرط إيقاف اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "لو المستخدم ضغط Enter من غير ما يكتب stop، إيه اللي هيحصل؟",
        "code": "",
        "options": [
          "هيمسح اللاعبين",
          "شرط ans == 'stop' مش هيتحقق، فهتلف للدور الجاي",
          "هيعمل خطأ",
          "اللعبة هتقف"
        ],
        "correct_index": 1,
        "explanation": "اللوب هتكمل طبيعي."
      },
      {
        "id": "Q39_alt2",
        "concept_id": "p1_09_stop_check",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 9): شرط إيقاف اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه مينفعش نكتب if ans == stop: من غير علامات تنصيص؟",
        "code": "",
        "options": [
          "عشان بايثون هيفتكر stop اسم متغير ومش هيلاقيه",
          "هيزود رقم",
          "هيتطبع",
          "هيشتغل عادي"
        ],
        "correct_index": 0,
        "explanation": "النص الصريح لازم علامات تنصيص."
      }
    ],
    "p1_10_game_over_out": [
      {
        "id": "Q40_alt1",
        "concept_id": "p1_10_game_over_out",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 10): رسالة النهاية بره اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا print(\"Game Over\") بمسافة بادئة جوه الـ while، هتتطبع إمتى؟",
        "code": "",
        "options": [
          "في الآخر بس",
          "مش هتتطبع",
          "في الأول بس",
          "في كل دور من أدوار اللعبة!"
        ],
        "correct_index": 3,
        "explanation": "السطر اللي جوه اللوب بيتكرر كل لفة."
      },
      {
        "id": "Q40_alt2",
        "concept_id": "p1_10_game_over_out",
        "part_id": "part4",
        "part_title": "الجزء 4: مشروع 1 — بناء لعبة الصراحة والقرعة خطوة بخطوة",
        "topic": "مشروع 1 (خطوة 10): رسالة النهاية بره اللوب",
        "is_essential": true,
        "type": "mcq",
        "question": "أي سطر بعد break جوه نفس الـ while مش بيتنفذ إلا لما...",
        "code": "",
        "options": [
          "يتنفذ في الأول",
          "المفروض ميتحطش حاجة بعد break في نفس الفرع لأنها بتخرج فوراً",
          "يتمسح",
          "يشتغل تاني"
        ],
        "correct_index": 1,
        "explanation": "break بتقطع اللوب وتخرج فوراً."
      }
    ],
    "p2_01_secret_num": [
      {
        "id": "Q41_alt1",
        "concept_id": "p2_01_secret_num",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 1): توليد الرقم السري",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا random.randrange(1, 50)، أكبر رقم ممكن يطلع كام؟",
        "code": "",
        "options": [
          "1",
          "50",
          "49",
          "51"
        ],
        "correct_index": 2,
        "explanation": "randrange بتقف قبل الرقم الأخير بـ 1."
      },
      {
        "id": "Q41_alt2",
        "concept_id": "p2_01_secret_num",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 1): توليد الرقم السري",
        "is_essential": true,
        "type": "mcq",
        "question": "السطر ده لازم يكون قبل الـ while loop عشان:",
        "code": "",
        "options": [
          "يتغير كل شوية",
          "يطبع 50",
          "يوقف اللوب",
          "الرقم السري يتحدد مرة واحدة ويفضل ثابت طول اللعبة"
        ],
        "correct_index": 3,
        "explanation": "عشان اللاعب يخمن نفس الرقم في الـ 5 محاولات."
      }
    ],
    "p2_02_tries_var": [
      {
        "id": "Q42_alt1",
        "concept_id": "p2_02_tries_var",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 2): تهيئة عدد المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه مينفعش نكتب tries = \"5\" بين علامات تنصيص؟",
        "code": "",
        "options": [
          "عادي ينفع",
          "عشان هننقص منه 1 بعدين (tries - 1) ومينفعش نطرح من نص",
          "عشان يطبع 5",
          "عشان النص أصغر"
        ],
        "correct_index": 1,
        "explanation": "الحسابات بتحتاج رقم int مش نص."
      },
      {
        "id": "Q42_alt2",
        "concept_id": "p2_02_tries_var",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 2): تهيئة عدد المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "نوع المتغير tries = 5 إيه؟",
        "code": "",
        "options": [
          "int",
          "list",
          "float",
          "string"
        ],
        "correct_index": 0,
        "explanation": "رقم صحيح int."
      }
    ],
    "p2_03_while_tries": [
      {
        "id": "Q43_alt1",
        "concept_id": "p2_03_while_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 3): شرط استمرار المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا if tries > 0: بدل while tries > 0:، اللاعب هيلعب كام محاولة؟",
        "code": "",
        "options": [
          "محاولة واحدة بس ومش هتتكرر!",
          "5 محاولات",
          "10 محاولات",
          "للأبد"
        ],
        "correct_index": 0,
        "explanation": "جملة if بتتنفذ مرة واحدة، بينما while بتكرر."
      },
      {
        "id": "Q43_alt2",
        "concept_id": "p2_03_while_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 3): شرط استمرار المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا while tries >= 0:، هيلعب كام محاولة (من 5 لـ 0)؟",
        "code": "",
        "options": [
          "4 محاولات",
          "5 محاولات",
          "6 محاولات (بزيادة محاولة عند الصفر)",
          "محاولة واحدة"
        ],
        "correct_index": 2,
        "explanation": "من 5 لـ 0 يعني 6 مرات."
      }
    ],
    "p2_04_print_tries": [
      {
        "id": "Q44_alt1",
        "concept_id": "p2_04_print_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 4): إظهار المحاولات المتبقية",
        "is_essential": true,
        "type": "mcq",
        "question": "لو كتبنا print(\"You have 5 tries\") ثابتة، إيه المشكلة؟",
        "code": "",
        "options": [
          "هتفضل تطبع 5 كل مرة حتى لما يفضل محاولة واحدة",
          "اللعبة هتقف",
          "مش هتطبع",
          "هتعمل خطأ"
        ],
        "correct_index": 0,
        "explanation": "لازم نستخدم المتغير {tries} عشان الرقم يتغير."
      },
      {
        "id": "Q44_alt2",
        "concept_id": "p2_04_print_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 4): إظهار المحاولات المتبقية",
        "is_essential": true,
        "type": "mcq",
        "question": "في تاني لفة (بعد أول محاولة غلط)، السطر ده هيطبع:",
        "code": "",
        "options": [
          "You have 4 tries",
          "You have 3 tries",
          "You have 5 tries",
          "You have 0 tries"
        ],
        "correct_index": 0,
        "explanation": "لأن tries نقصت 1 بقت 4."
      }
    ],
    "p2_05_input_guess": [
      {
        "id": "Q45_alt1",
        "concept_id": "p2_05_input_guess",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 5): أخذ تخمين اللاعب كرقم",
        "is_essential": true,
        "type": "mcq",
        "question": "ينفع نحط السطر guess = int(input(...)) بره اللوب قبل while؟",
        "code": "",
        "options": [
          "في آخر السطر",
          "ممنوع جوه اللوب",
          "أيوه عادي",
          "لأ، لازم جوه اللوب عشان نطلب رقم جديد في كل محاولة"
        ],
        "correct_index": 3,
        "explanation": "لو بره اللوب هيسأل المستخدم مرة واحدة فقط."
      },
      {
        "id": "Q45_alt2",
        "concept_id": "p2_05_input_guess",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 5): أخذ تخمين اللاعب كرقم",
        "is_essential": true,
        "type": "mcq",
        "question": "لو المستخدم كتب 25 وضغط Enter، المتغير guess جواه:",
        "code": "",
        "options": [
          "الرقم الصحيح 25 (int)",
          "النص \"25\"",
          "secret",
          "5"
        ],
        "correct_index": 0,
        "explanation": "دالة int حولته لرقم صحيح."
      }
    ],
    "p2_06_win_break": [
      {
        "id": "Q46_alt1",
        "concept_id": "p2_06_win_break",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 6): فحص الفوز وإيقاف اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "إيه اللي هيحصل لو نسينا break تحت print(\"won\")؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "هيطبع you lose",
          "هيكسب ويقفل",
          "هيطبع won ويكمل يسأله عن تخمين تاني!"
        ],
        "correct_index": 3,
        "explanation": "break هي اللي بتوقف اللوب."
      },
      {
        "id": "Q46_alt2",
        "concept_id": "p2_06_win_break",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 6): فحص الفوز وإيقاف اللعبة",
        "is_essential": true,
        "type": "mcq",
        "question": "علامة المقارنة الصحيحة للتساوي في بايثون هي:",
        "code": "",
        "options": [
          "==",
          "=",
          "===",
          "!="
        ],
        "correct_index": 0,
        "explanation": "== للتساوي."
      }
    ],
    "p2_07_elif_smaller": [
      {
        "id": "Q47_alt1",
        "concept_id": "p2_07_elif_smaller",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 7): تلميح الرقم الأكبر",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الرقم السري 30 واللاعب كتب 10، أي جملة هتتنفذ؟",
        "code": "",
        "options": [
          "if guess == secret",
          "elif guess < secret -> try bigger",
          "else",
          "elif guess > secret"
        ],
        "correct_index": 1,
        "explanation": "10 أصغر من 30."
      },
      {
        "id": "Q47_alt2",
        "concept_id": "p2_07_elif_smaller",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 7): تلميح الرقم الأكبر",
        "is_essential": true,
        "type": "mcq",
        "question": "ليه استخدمنا elif مش if تانية؟",
        "code": "",
        "options": [
          "مينفعش نكتب if",
          "عشان كلهم مرتبطين ببعض، لو الشرط الأول متحققش يفحص اللي بعده",
          "عشان يطبع الاتنين",
          "عشان elif أسرع بس"
        ],
        "correct_index": 1,
        "explanation": "elif بتربط البدائل في سلسلة واحدة."
      }
    ],
    "p2_08_elif_bigger": [
      {
        "id": "Q48_alt1",
        "concept_id": "p2_08_elif_bigger",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 8): تلميح الرقم الأصغر",
        "is_essential": true,
        "type": "mcq",
        "question": "لو الرقم السري 20 واللاعب كتب 45، هيطبع له إيه؟",
        "code": "",
        "options": [
          "you lose",
          "try smaller",
          "won",
          "try bigger"
        ],
        "correct_index": 1,
        "explanation": "45 أكبر من 20."
      },
      {
        "id": "Q48_alt2",
        "concept_id": "p2_08_elif_bigger",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 8): تلميح الرقم الأصغر",
        "is_essential": true,
        "type": "mcq",
        "question": "علامة > في guess > secret معناها:",
        "code": "",
        "options": [
          "أصغر من",
          "لا يساوي",
          "أكبر من",
          "يساوي"
        ],
        "correct_index": 2,
        "explanation": "> تعني أكبر من."
      }
    ],
    "p2_09_dec_tries": [
      {
        "id": "Q49_alt1",
        "concept_id": "p2_09_dec_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 9): إنقاص عداد المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا tries = tries - 1 جوه الـ elif الأخيرة بس، إيه اللي هيحصل لما يخمن رقم صغير (elif الأولى)؟",
        "code": "",
        "options": [
          "هتنقص عادي",
          "المحاولات مش هتنقص لما يخمن رقم صغير!",
          "هيكسب",
          "هيتقفل البرنامج"
        ],
        "correct_index": 1,
        "explanation": "عشان تنقص في كل الحالات الغلط لازم تكون على مستوى اللوب."
      },
      {
        "id": "Q49_alt2",
        "concept_id": "p2_09_dec_tries",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 9): إنقاص عداد المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "لو tries = 5 ونفذنا tries = tries - 1، هتبقى كام؟",
        "code": "",
        "options": [
          "1",
          "6",
          "5",
          "4"
        ],
        "correct_index": 3,
        "explanation": "5 - 1 = 4."
      }
    ],
    "p2_10_while_else_lose": [
      {
        "id": "Q50_alt1",
        "concept_id": "p2_10_while_else_lose",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 10): رسالة الخسارة عند انتهاء المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "لو حطينا print(\"you lose\") بره اللوب بدون else:، إيه المشكلة؟",
        "code": "",
        "options": [
          "هيعمل خطأ",
          "هتتطبع حتى لو اللاعب كسب وخرج بـ break!",
          "هتتطبع في الأول",
          "مش هتتطبع أبداً"
        ],
        "correct_index": 1,
        "explanation": "بدون else: السطر اللي بره اللوب بيتنفذ في الفوز والخسارة!"
      },
      {
        "id": "Q50_alt2",
        "concept_id": "p2_10_while_else_lose",
        "part_id": "part5",
        "part_title": "الجزء 5: مشروع 2 — بناء لعبة تخمين الرقم بـ 5 محاولات خطوة بخطوة",
        "topic": "مشروع 2 (خطوة 10): رسالة الخسارة عند انتهاء المحاولات",
        "is_essential": true,
        "type": "mcq",
        "question": "كلمة else: بتاعة الـ while بتشتغل إمتى؟",
        "code": "",
        "options": [
          "فقط لما اللوب تخلص طبيعي بدون break",
          "بعد break",
          "في كل لفة",
          "قبل اللوب"
        ],
        "correct_index": 0,
        "explanation": "لو حصل break، الـ else بتتجاهل."
      }
    ]
  }
};
