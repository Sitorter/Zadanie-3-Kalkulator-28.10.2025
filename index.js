let num1 = 5;
let num2 = 0;

let operator = '/';

let output = 0;

switch(operator) {
    case '+':
        output = num1+num2;
        break;
        case '-':
            output = num1-num2;
            break;
            case '*':
                output = num1*num2;
                break;
                case '/':
                    if (num2===0) {
                        console.log("Nie mozna dzielic przez zero");
                        output = undefined;
                    }else{
                        output = num1/num2;
                    }
                    break;
                    default:
                        console.log('Unknown operator: ' + operator);
                        break;
}

console.log("Wynik: "+output);
