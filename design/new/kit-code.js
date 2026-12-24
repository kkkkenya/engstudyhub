/* The Arduino sketch for whatever you just did on the stage. Every one is compiled for a real Uno by check-code.py. */
(function(g){
var S=[
function(o){return `// Blinks a name in Morse code on the Uno's own light.
// Needs: the Uno and its USB cable. No wiring.
const char NAME[] = "${o.name}";
const int UNIT = 200;  // length of one dot, in milliseconds

const char* const MORSE[26] = {
  ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
  ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
  "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."
};

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  for (int i = 0; NAME[i]; i++) {
    for (const char* m = MORSE[NAME[i] - 'A']; *m; m++) {
      digitalWrite(LED_BUILTIN, HIGH);
      delay(*m == '-' ? 3 * UNIT : UNIT);
      digitalWrite(LED_BUILTIN, LOW);
      delay(UNIT);
    }
    delay(2 * UNIT);  // gap between letters
  }
  delay(4 * UNIT);    // gap before the name starts again
}`},
function(){return `// Shows distance, temperature and humidity on the small screen.
// Libraries: Adafruit SSD1306, Adafruit GFX, DHT sensor library
// Wiring: HC-SR04 TRIG 9, ECHO 10. DHT22 data 2.
//         OLED SDA A4, SCL A5. All of them 5V and GND.
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <DHT.h>

const int TRIG = 9, ECHO = 10;
Adafruit_SSD1306 screen(128, 64, &Wire, -1);
DHT dht(2, DHT22);

float distanceCm() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);
  return us * 0.0343 / 2;  // sound travels there and back
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  dht.begin();
  screen.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  screen.setTextColor(SSD1306_WHITE);
}

void loop() {
  float cm = distanceCm();
  screen.clearDisplay();
  screen.setTextSize(3);
  screen.setCursor(0, 4);
  if (cm > 0) {
    screen.print(cm, 0);
    screen.print(" cm");
  } else {
    screen.print("--");
  }
  screen.setTextSize(1);
  screen.setCursor(0, 48);
  screen.print(dht.readTemperature(), 1);
  screen.print(" C   ");
  screen.print(dht.readHumidity(), 0);
  screen.print(" %");
  screen.display();
  delay(100);
}`},
function(o){return `// Follows a line, and stops when something is in the way.
// Wiring: L298N ENA 5, IN1 2, IN2 4 (left motors)
//               ENB 6, IN3 7, IN4 8 (right motors)
//         Line sensors A0 to A4, left to right.
//         HC-SR04 TRIG 12, ECHO 11. Servo 9.
#include <Servo.h>

const int SPEED = ${o.pwm};     // 0 to 255. Faster is harder to steer.
const int TURN = 45;       // how hard it corrects
const int LINE = LOW;      // use HIGH if your sensors read the other way
const int STOP_CM = 20;

const int EYES[5] = {A0, A1, A2, A3, A4};
const int TRIG = 12, ECHO = 11;
Servo neck;
int error = 0;             // -2 is far left, 2 is far right
unsigned long lastLook = 0;
bool blocked = false;

void motor(int en, int a, int b, int power) {
  power = constrain(power, -255, 255);
  digitalWrite(a, power > 0);
  digitalWrite(b, power < 0);
  analogWrite(en, abs(power));
}

bool somethingAhead() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 6000);
  return us > 0 && us / 58 < STOP_CM;
}

void setup() {
  const int outs[] = {2, 4, 5, 6, 7, 8, TRIG};
  for (int p : outs) pinMode(p, OUTPUT);
  for (int p : EYES) pinMode(p, INPUT);
  pinMode(ECHO, INPUT);
  neck.attach(9);
  neck.write(90);          // look straight ahead
}

void loop() {
  if (millis() - lastLook > 60) {
    lastLook = millis();
    blocked = somethingAhead();
  }
  if (blocked) {
    motor(5, 2, 4, 0);
    motor(6, 7, 8, 0);
    return;
  }
  int sum = 0, seen = 0;
  for (int i = 0; i < 5; i++) {
    if (digitalRead(EYES[i]) == LINE) {
      sum += i - 2;
      seen++;
    }
  }
  if (seen) error = sum / seen;
  else error = error < 0 ? -3 : 3;  // lost: turn to the last side it saw
  motor(5, 2, 4, SPEED + error * TURN);
  motor(6, 7, 8, SPEED - error * TURN);
}`},
function(o){return `// Drives the lead screw to a position, then prints where the encoder says it is.
// Library: AccelStepper
// Wiring: motor on the CNC Shield's Y axis, no microstep jumpers.
//         Encoder A to A0, B to A1. Encoder power and GND to 5V and GND.
// Push the carriage to 0 mm by hand before you switch it on.
#include <AccelStepper.h>

const float TARGET_MM = ${o.mm};
const float MM_PER_TURN = 8;      // check this against your screw
const float STEPS_PER_TURN = 200;
const float PULSES_PER_TURN = 600;

AccelStepper motor(AccelStepper::DRIVER, 3, 6);  // Y step, Y direction
volatile long pulses = 0;
volatile byte lastA = 0;

ISR(PCINT1_vect) {                // runs each time encoder A changes
  byte a = PINC & 1;
  if (a && !lastA) pulses += (PINC & 2) ? -1 : 1;
  lastA = a;
}

void setup() {
  Serial.begin(115200);
  pinMode(8, OUTPUT);
  digitalWrite(8, LOW);           // switch the motor drivers on
  pinMode(A0, INPUT_PULLUP);
  pinMode(A1, INPUT_PULLUP);
  PCICR |= bit(PCIE1);
  PCMSK1 |= bit(PCINT8);
  motor.setMaxSpeed(1000);
  motor.setAcceleration(800);
  motor.moveTo(lround(TARGET_MM / MM_PER_TURN * STEPS_PER_TURN));
}

void loop() {
  static bool told = false;
  motor.run();
  if (!told && motor.distanceToGo() == 0) {
    noInterrupts();
    long p = pulses;
    interrupts();
    Serial.print(p * MM_PER_TURN / PULSES_PER_TURN, 1);
    Serial.println(" mm");
    told = true;
  }
}`}];
g.KITCODE=function(i,o){return S[i](o)};
if(typeof module!=='undefined')module.exports=g.KITCODE;
})(typeof window!=='undefined'?window:globalThis);
