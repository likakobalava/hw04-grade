// grade.js - grade for a score from 0 to 100
// იღებს ქულას (0-100), ბეჭდავს შეფასებას, ჩააბარა თუ არა და მოკლე შეტყობინებას.

function checkScore(score) {
  let grade;

  // 1) if / else if / else ჯაჭვი - ვიწრო პირობა პირველი (უმაღლესი შეფასებიდან ქვემოთ)
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else if (score >= 41) {
    grade = "FX";
  } else {
    grade = "F";
  }

  // 2) ternary - ჩააბარა თუ არა (გამსვლელი ქულა 51)
  const status = score >= 51 ? "passed" : "not passed";

  // 3) switch - მოკლე შეტყობინება შეფასების მიხედვით
  let message;
  switch (grade) {
    case "A":
      message = "ფრიადი!";
      break;
    case "B":
      message = "ძალიან კარგი";
      break;
    case "C":
      message = "კარგი";
      break;
    case "D":
      message = "დამაკმაყოფილებელი";
      break;
    case "E":
      message = "საკმარისი";
      break;
    case "FX":
      message = "ვერ ჩააბარე, შეგიძლია ხელახლა სცადო";
      break;
    default:
      message = "ჩაიჭერი";
      break;
  }

  console.log(score + " -> " + grade + " | " + status + " | " + message);
}

// ტესტური ქულები, საზღვრების ჩათვლით
checkScore(0);
checkScore(50);
checkScore(51);
checkScore(87);
checkScore(91);
checkScore(100);
