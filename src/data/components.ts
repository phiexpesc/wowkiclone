import type { ComponentType, ExampleProject } from '@/types';

export const componentLibrary: ComponentType[] = [
  // Boards
  {
    id: 'arduino-uno',
    name: 'Arduino Uno',
    category: 'boards',
    icon: 'Cpu',
    width: 260,
    height: 180,
    pins: [
      // Digital pins (0-13)
      { id: 'D0', name: '0', type: 'digital', x: 130, y: 10, direction: 'bidirectional' },
      { id: 'D1', name: '1', type: 'digital', x: 145, y: 10, direction: 'bidirectional' },
      { id: 'D2', name: '2', type: 'digital', x: 160, y: 10, direction: 'bidirectional' },
      { id: 'D3', name: '3', type: 'pwm', x: 175, y: 10, direction: 'bidirectional' },
      { id: 'D4', name: '4', type: 'digital', x: 190, y: 10, direction: 'bidirectional' },
      { id: 'D5', name: '5', type: 'pwm', x: 205, y: 10, direction: 'bidirectional' },
      { id: 'D6', name: '6', type: 'pwm', x: 220, y: 10, direction: 'bidirectional' },
      { id: 'D7', name: '7', type: 'digital', x: 235, y: 10, direction: 'bidirectional' },
      { id: 'D8', name: '8', type: 'digital', x: 250, y: 10, direction: 'bidirectional' },
      { id: 'D9', name: '9', type: 'pwm', x: 265, y: 10, direction: 'bidirectional' },
      { id: 'D10', name: '10', type: 'pwm', x: 280, y: 10, direction: 'bidirectional' },
      { id: 'D11', name: '11', type: 'pwm', x: 295, y: 10, direction: 'bidirectional' },
      { id: 'D12', name: '12', type: 'digital', x: 310, y: 10, direction: 'bidirectional' },
      { id: 'D13', name: '13', type: 'digital', x: 325, y: 10, direction: 'bidirectional' },
      // Analog pins (A0-A5)
      { id: 'A0', name: 'A0', type: 'analog', x: 130, y: 170, direction: 'input' },
      { id: 'A1', name: 'A1', type: 'analog', x: 145, y: 170, direction: 'input' },
      { id: 'A2', name: 'A2', type: 'analog', x: 160, y: 170, direction: 'input' },
      { id: 'A3', name: 'A3', type: 'analog', x: 175, y: 170, direction: 'input' },
      { id: 'A4', name: 'A4', type: 'i2c', x: 190, y: 170, direction: 'bidirectional' },
      { id: 'A5', name: 'A5', type: 'i2c', x: 205, y: 170, direction: 'bidirectional' },
      // Power pins
      { id: '5V', name: '5V', type: 'power', x: 220, y: 170, direction: 'output' },
      { id: '3V3', name: '3.3V', type: 'power', x: 235, y: 170, direction: 'output' },
      { id: 'GND1', name: 'GND', type: 'ground', x: 250, y: 170, direction: 'input' },
      { id: 'GND2', name: 'GND', type: 'ground', x: 265, y: 170, direction: 'input' },
      { id: 'VIN', name: 'VIN', type: 'power', x: 280, y: 170, direction: 'input' },
    ],
    properties: {
      hasBuiltInLed: true,
      ledPin: 'D13',
    },
  },
  {
    id: 'arduino-nano',
    name: 'Arduino Nano',
    category: 'boards',
    icon: 'Cpu',
    width: 180,
    height: 90,
    pins: [
      { id: 'D0', name: 'D0', type: 'digital', x: 10, y: 45, direction: 'bidirectional' },
      { id: 'D1', name: 'D1', type: 'digital', x: 25, y: 45, direction: 'bidirectional' },
      { id: 'D2', name: 'D2', type: 'digital', x: 40, y: 45, direction: 'bidirectional' },
      { id: 'D3', name: 'D3', type: 'pwm', x: 55, y: 45, direction: 'bidirectional' },
      { id: 'D4', name: 'D4', type: 'digital', x: 70, y: 45, direction: 'bidirectional' },
      { id: 'D5', name: 'D5', type: 'pwm', x: 85, y: 45, direction: 'bidirectional' },
      { id: 'D6', name: 'D6', type: 'pwm', x: 100, y: 45, direction: 'bidirectional' },
      { id: 'D7', name: 'D7', type: 'digital', x: 115, y: 45, direction: 'bidirectional' },
      { id: 'D8', name: 'D8', type: 'digital', x: 130, y: 45, direction: 'bidirectional' },
      { id: 'D9', name: 'D9', type: 'pwm', x: 145, y: 45, direction: 'bidirectional' },
      { id: 'D10', name: 'D10', type: 'pwm', x: 160, y: 45, direction: 'bidirectional' },
      { id: 'D11', name: 'D11', type: 'pwm', x: 175, y: 45, direction: 'bidirectional' },
      { id: 'D12', name: 'D12', type: 'digital', x: 10, y: 55, direction: 'bidirectional' },
      { id: 'D13', name: 'D13', type: 'digital', x: 25, y: 55, direction: 'bidirectional' },
      { id: 'A0', name: 'A0', type: 'analog', x: 40, y: 55, direction: 'input' },
      { id: 'A1', name: 'A1', type: 'analog', x: 55, y: 55, direction: 'input' },
      { id: 'A2', name: 'A2', type: 'analog', x: 70, y: 55, direction: 'input' },
      { id: 'A3', name: 'A3', type: 'analog', x: 85, y: 55, direction: 'input' },
      { id: 'A4', name: 'A4', type: 'i2c', x: 100, y: 55, direction: 'bidirectional' },
      { id: 'A5', name: 'A5', type: 'i2c', x: 115, y: 55, direction: 'bidirectional' },
      { id: '5V', name: '5V', type: 'power', x: 130, y: 55, direction: 'output' },
      { id: 'GND', name: 'GND', type: 'ground', x: 145, y: 55, direction: 'input' },
      { id: 'VIN', name: 'VIN', type: 'power', x: 160, y: 55, direction: 'input' },
    ],
    properties: {
      hasBuiltInLed: true,
      ledPin: 'D13',
    },
  },
  {
    id: 'esp32',
    name: 'ESP32 DevKit',
    category: 'boards',
    icon: 'Wifi',
    width: 280,
    height: 130,
    pins: [
      { id: 'D0', name: 'GPIO0', type: 'digital', x: 20, y: 10, direction: 'bidirectional' },
      { id: 'D1', name: 'GPIO1', type: 'digital', x: 40, y: 10, direction: 'bidirectional' },
      { id: 'D2', name: 'GPIO2', type: 'digital', x: 60, y: 10, direction: 'bidirectional' },
      { id: 'D3', name: 'GPIO3', type: 'digital', x: 80, y: 10, direction: 'bidirectional' },
      { id: 'D4', name: 'GPIO4', type: 'digital', x: 100, y: 10, direction: 'bidirectional' },
      { id: 'D5', name: 'GPIO5', type: 'digital', x: 120, y: 10, direction: 'bidirectional' },
      { id: 'D12', name: 'GPIO12', type: 'digital', x: 140, y: 10, direction: 'bidirectional' },
      { id: 'D13', name: 'GPIO13', type: 'digital', x: 160, y: 10, direction: 'bidirectional' },
      { id: 'D14', name: 'GPIO14', type: 'digital', x: 180, y: 10, direction: 'bidirectional' },
      { id: 'D15', name: 'GPIO15', type: 'digital', x: 200, y: 10, direction: 'bidirectional' },
      { id: 'D16', name: 'GPIO16', type: 'digital', x: 220, y: 10, direction: 'bidirectional' },
      { id: 'D17', name: 'GPIO17', type: 'digital', x: 240, y: 10, direction: 'bidirectional' },
      { id: 'D18', name: 'GPIO18', type: 'spi', x: 260, y: 10, direction: 'bidirectional' },
      { id: 'D19', name: 'GPIO19', type: 'spi', x: 20, y: 120, direction: 'bidirectional' },
      { id: 'D21', name: 'GPIO21', type: 'i2c', x: 40, y: 120, direction: 'bidirectional' },
      { id: 'D22', name: 'GPIO22', type: 'i2c', x: 60, y: 120, direction: 'bidirectional' },
      { id: 'D23', name: 'GPIO23', type: 'spi', x: 80, y: 120, direction: 'bidirectional' },
      { id: 'D25', name: 'GPIO25', type: 'digital', x: 100, y: 120, direction: 'bidirectional' },
      { id: 'D26', name: 'GPIO26', type: 'digital', x: 120, y: 120, direction: 'bidirectional' },
      { id: 'D27', name: 'GPIO27', type: 'digital', x: 140, y: 120, direction: 'bidirectional' },
      { id: 'D32', name: 'GPIO32', type: 'analog', x: 160, y: 120, direction: 'input' },
      { id: 'D33', name: 'GPIO33', type: 'analog', x: 180, y: 120, direction: 'input' },
      { id: 'D34', name: 'GPIO34', type: 'analog', x: 200, y: 120, direction: 'input' },
      { id: 'D35', name: 'GPIO35', type: 'analog', x: 220, y: 120, direction: 'input' },
      { id: '3V3', name: '3.3V', type: 'power', x: 240, y: 120, direction: 'output' },
      { id: 'GND', name: 'GND', type: 'ground', x: 260, y: 120, direction: 'input' },
    ],
    properties: {
      hasBuiltInLed: true,
      ledPin: 'D2',
      hasWiFi: true,
      hasBluetooth: true,
    },
  },
  
  // Inputs
  {
    id: 'push-button',
    name: 'Push Button',
    category: 'inputs',
    icon: 'CircleDot',
    width: 40,
    height: 40,
    pins: [
      { id: 'P1', name: '1', type: 'digital', x: 5, y: 20, direction: 'output' },
      { id: 'P2', name: '2', type: 'digital', x: 35, y: 20, direction: 'output' },
    ],
    properties: {
      isPressed: false,
      bounce: true,
    },
  },
  {
    id: 'slide-switch',
    name: 'Slide Switch',
    category: 'inputs',
    icon: 'ToggleLeft',
    width: 50,
    height: 30,
    pins: [
      { id: 'P1', name: '1', type: 'digital', x: 5, y: 15, direction: 'output' },
      { id: 'P2', name: '2', type: 'digital', x: 25, y: 15, direction: 'output' },
      { id: 'P3', name: '3', type: 'digital', x: 45, y: 15, direction: 'output' },
    ],
    properties: {
      position: 'left',
    },
  },
  {
    id: 'potentiometer',
    name: 'Potentiometer',
    category: 'inputs',
    icon: 'Gauge',
    width: 60,
    height: 60,
    pins: [
      { id: 'VCC', name: 'VCC', type: 'power', x: 10, y: 5, direction: 'input' },
      { id: 'OUT', name: 'OUT', type: 'analog', x: 30, y: 5, direction: 'output' },
      { id: 'GND', name: 'GND', type: 'ground', x: 50, y: 5, direction: 'input' },
    ],
    properties: {
      value: 512,
      min: 0,
      max: 1023,
    },
  },
  
  // Outputs
  {
    id: 'led-red',
    name: 'LED (Red)',
    category: 'outputs',
    icon: 'Lightbulb',
    width: 30,
    height: 30,
    pins: [
      { id: 'ANODE', name: '+', type: 'digital', x: 5, y: 15, direction: 'input' },
      { id: 'CATHODE', name: '-', type: 'ground', x: 25, y: 15, direction: 'input' },
    ],
    properties: {
      color: '#ef4444',
      isOn: false,
      brightness: 255,
    },
  },
  {
    id: 'led-green',
    name: 'LED (Green)',
    category: 'outputs',
    icon: 'Lightbulb',
    width: 30,
    height: 30,
    pins: [
      { id: 'ANODE', name: '+', type: 'digital', x: 5, y: 15, direction: 'input' },
      { id: 'CATHODE', name: '-', type: 'ground', x: 25, y: 15, direction: 'input' },
    ],
    properties: {
      color: '#10b981',
      isOn: false,
      brightness: 255,
    },
  },
  {
    id: 'led-blue',
    name: 'LED (Blue)',
    category: 'outputs',
    icon: 'Lightbulb',
    width: 30,
    height: 30,
    pins: [
      { id: 'ANODE', name: '+', type: 'digital', x: 5, y: 15, direction: 'input' },
      { id: 'CATHODE', name: '-', type: 'ground', x: 25, y: 15, direction: 'input' },
    ],
    properties: {
      color: '#3b82f6',
      isOn: false,
      brightness: 255,
    },
  },
  {
    id: 'rgb-led',
    name: 'RGB LED',
    category: 'outputs',
    icon: 'Palette',
    width: 40,
    height: 40,
    pins: [
      { id: 'R', name: 'R', type: 'pwm', x: 5, y: 20, direction: 'input' },
      { id: 'G', name: 'G', type: 'pwm', x: 15, y: 20, direction: 'input' },
      { id: 'B', name: 'B', type: 'pwm', x: 25, y: 20, direction: 'input' },
      { id: 'GND', name: '-', type: 'ground', x: 35, y: 20, direction: 'input' },
    ],
    properties: {
      r: 0,
      g: 0,
      b: 0,
    },
  },
  {
    id: 'buzzer',
    name: 'Buzzer',
    category: 'outputs',
    icon: 'Volume2',
    width: 40,
    height: 40,
    pins: [
      { id: 'POS', name: '+', type: 'digital', x: 10, y: 20, direction: 'input' },
      { id: 'NEG', name: '-', type: 'ground', x: 30, y: 20, direction: 'input' },
    ],
    properties: {
      frequency: 1000,
      isPlaying: false,
    },
  },
  {
    id: 'servo',
    name: 'Servo Motor',
    category: 'outputs',
    icon: 'RotateCw',
    width: 50,
    height: 60,
    pins: [
      { id: 'GND', name: 'GND', type: 'ground', x: 10, y: 5, direction: 'input' },
      { id: 'VCC', name: 'VCC', type: 'power', x: 25, y: 5, direction: 'input' },
      { id: 'SIG', name: 'SIG', type: 'pwm', x: 40, y: 5, direction: 'input' },
    ],
    properties: {
      angle: 90,
      minAngle: 0,
      maxAngle: 180,
    },
  },
  
  // Displays
  {
    id: 'lcd1602',
    name: 'LCD 16x2',
    category: 'displays',
    icon: 'Monitor',
    width: 160,
    height: 60,
    pins: [
      { id: 'VSS', name: 'VSS', type: 'ground', x: 10, y: 5, direction: 'input' },
      { id: 'VDD', name: 'VDD', type: 'power', x: 30, y: 5, direction: 'input' },
      { id: 'VO', name: 'VO', type: 'analog', x: 50, y: 5, direction: 'input' },
      { id: 'RS', name: 'RS', type: 'digital', x: 70, y: 5, direction: 'input' },
      { id: 'RW', name: 'RW', type: 'digital', x: 90, y: 5, direction: 'input' },
      { id: 'E', name: 'E', type: 'digital', x: 110, y: 5, direction: 'input' },
      { id: 'D4', name: 'D4', type: 'digital', x: 130, y: 5, direction: 'input' },
      { id: 'D5', name: 'D5', type: 'digital', x: 150, y: 5, direction: 'input' },
      { id: 'D6', name: 'D6', type: 'digital', x: 10, y: 55, direction: 'input' },
      { id: 'D7', name: 'D7', type: 'digital', x: 30, y: 55, direction: 'input' },
      { id: 'A', name: 'A', type: 'power', x: 50, y: 55, direction: 'input' },
      { id: 'K', name: 'K', type: 'ground', x: 70, y: 55, direction: 'input' },
    ],
    properties: {
      text: '',
      backlight: true,
      rows: 2,
      cols: 16,
    },
  },
  {
    id: 'oled12864',
    name: 'OLED 128x64',
    category: 'displays',
    icon: 'Smartphone',
    width: 100,
    height: 80,
    pins: [
      { id: 'GND', name: 'GND', type: 'ground', x: 10, y: 5, direction: 'input' },
      { id: 'VCC', name: 'VCC', type: 'power', x: 30, y: 5, direction: 'input' },
      { id: 'SCL', name: 'SCL', type: 'i2c', x: 50, y: 5, direction: 'input' },
      { id: 'SDA', name: 'SDA', type: 'i2c', x: 70, y: 5, direction: 'input' },
    ],
    properties: {
      address: '0x3C',
      width: 128,
      height: 64,
    },
  },
  {
    id: '7segment',
    name: '7-Segment Display',
    category: 'displays',
    icon: 'Hash',
    width: 80,
    height: 120,
    pins: [
      { id: 'A', name: 'A', type: 'digital', x: 20, y: 5, direction: 'input' },
      { id: 'B', name: 'B', type: 'digital', x: 40, y: 5, direction: 'input' },
      { id: 'C', name: 'C', type: 'digital', x: 60, y: 5, direction: 'input' },
      { id: 'D', name: 'D', type: 'digital', x: 20, y: 115, direction: 'input' },
      { id: 'E', name: 'E', type: 'digital', x: 40, y: 115, direction: 'input' },
      { id: 'F', name: 'F', type: 'digital', x: 60, y: 115, direction: 'input' },
      { id: 'G', name: 'G', type: 'digital', x: 75, y: 60, direction: 'input' },
      { id: 'DP', name: 'DP', type: 'digital', x: 5, y: 60, direction: 'input' },
    ],
    properties: {
      value: 0,
      common: 'cathode',
    },
  },
  
  // Sensors
  {
    id: 'dht22',
    name: 'DHT22 Sensor',
    category: 'sensors',
    icon: 'Thermometer',
    width: 50,
    height: 40,
    pins: [
      { id: 'VCC', name: 'VCC', type: 'power', x: 10, y: 5, direction: 'input' },
      { id: 'DATA', name: 'DATA', type: 'digital', x: 25, y: 5, direction: 'bidirectional' },
      { id: 'GND', name: 'GND', type: 'ground', x: 40, y: 5, direction: 'input' },
    ],
    properties: {
      temperature: 25,
      humidity: 50,
    },
  },
  {
    id: 'ultrasonic',
    name: 'Ultrasonic Sensor',
    category: 'sensors',
    icon: 'MoveHorizontal',
    width: 80,
    height: 40,
    pins: [
      { id: 'VCC', name: 'VCC', type: 'power', x: 15, y: 5, direction: 'input' },
      { id: 'TRIG', name: 'TRIG', type: 'digital', x: 35, y: 5, direction: 'input' },
      { id: 'ECHO', name: 'ECHO', type: 'digital', x: 55, y: 5, direction: 'output' },
      { id: 'GND', name: 'GND', type: 'ground', x: 75, y: 5, direction: 'input' },
    ],
    properties: {
      distance: 100,
      maxDistance: 400,
    },
  },
  
  // Passive
  {
    id: 'breadboard',
    name: 'Breadboard',
    category: 'passive',
    icon: 'LayoutGrid',
    width: 400,
    height: 150,
    pins: [],
    properties: {
      rows: 10,
      cols: 30,
    },
  },
  {
    id: 'resistor',
    name: 'Resistor',
    category: 'passive',
    icon: 'Minus',
    width: 60,
    height: 20,
    pins: [
      { id: 'P1', name: '1', type: 'digital', x: 5, y: 10, direction: 'bidirectional' },
      { id: 'P2', name: '2', type: 'digital', x: 55, y: 10, direction: 'bidirectional' },
    ],
    properties: {
      resistance: 220,
      unit: 'ohm',
    },
  },
];

export const exampleProjects: ExampleProject[] = [
  {
    id: 'blink',
    name: 'Blink LED',
    description: 'The classic Arduino blink example - turn an LED on and off',
    board: 'arduino-uno',
    code: `// Blink LED Example
// Turns an LED on for one second, then off for one second

void setup() {
  // Initialize digital pin LED_BUILTIN as an output
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // Turn the LED on
  delay(1000);                      // Wait for a second
  digitalWrite(LED_BUILTIN, LOW);   // Turn the LED off
  delay(1000);                      // Wait for a second
}`,
  },
  {
    id: 'button-led',
    name: 'Button Control',
    description: 'Control an LED with a push button',
    board: 'arduino-uno',
    code: `// Button Control LED Example
// Press the button to turn on the LED

const int buttonPin = 2;  // Pushbutton pin
const int ledPin = 13;    // LED pin

int buttonState = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT);
}

void loop() {
  buttonState = digitalRead(buttonPin);
  
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);  // Turn LED on
  } else {
    digitalWrite(ledPin, LOW);   // Turn LED off
  }
}`,
  },
  {
    id: 'serial-hello',
    name: 'Serial Hello',
    description: 'Send messages to the serial monitor',
    board: 'arduino-uno',
    code: `// Serial Communication Example
// Sends a hello message every second

void setup() {
  Serial.begin(9600);
  Serial.println("Hello from Arduino!");
}

void loop() {
  Serial.println("Hello World!");
  delay(1000);
}`,
  },
  {
    id: 'analog-read',
    name: 'Analog Read',
    description: 'Read analog values from a potentiometer',
    board: 'arduino-uno',
    code: `// Analog Read Example
// Read potentiometer value and print to serial

const int potPin = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorValue = analogRead(potPin);
  float voltage = sensorValue * (5.0 / 1023.0);
  
  Serial.print("Analog value: ");
  Serial.print(sensorValue);
  Serial.print(" | Voltage: ");
  Serial.print(voltage);
  Serial.println("V");
  
  delay(500);
}`,
  },
  {
    id: 'servo-sweep',
    name: 'Servo Sweep',
    description: 'Sweep a servo motor back and forth',
    board: 'arduino-uno',
    code: `// Servo Sweep Example
// Sweeps a servo motor from 0 to 180 degrees

#include <Servo.h>

Servo myServo;
const int servoPin = 9;

void setup() {
  myServo.attach(servoPin);
}

void loop() {
  // Sweep from 0 to 180 degrees
  for (int angle = 0; angle <= 180; angle++) {
    myServo.write(angle);
    delay(15);
  }
  
  // Sweep back from 180 to 0 degrees
  for (int angle = 180; angle >= 0; angle--) {
    myServo.write(angle);
    delay(15);
  }
}`,
  },
  {
    id: 'lcd-hello',
    name: 'LCD Display',
    description: 'Display text on an LCD screen',
    board: 'arduino-uno',
    code: `// LCD Display Example
// Display text on a 16x2 LCD

#include <LiquidCrystal.h>

const int rs = 12, en = 11, d4 = 5, d5 = 4, d6 = 3, d7 = 2;
LiquidCrystal lcd(rs, en, d4, d5, d6, d7);

void setup() {
  lcd.begin(16, 2);
  lcd.print("Hello, World!");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print(millis() / 1000);
  lcd.print(" seconds");
  delay(1000);
}`,
  },
  {
    id: 'rgb-led',
    name: 'RGB LED',
    description: 'Control an RGB LED with PWM',
    board: 'arduino-uno',
    code: `// RGB LED Example
// Cycles through colors on an RGB LED

const int redPin = 9;
const int greenPin = 10;
const int bluePin = 11;

void setup() {
  pinMode(redPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  pinMode(bluePin, OUTPUT);
}

void setColor(int red, int green, int blue) {
  analogWrite(redPin, red);
  analogWrite(greenPin, green);
  analogWrite(bluePin, blue);
}

void loop() {
  // Red
  setColor(255, 0, 0);
  delay(1000);
  
  // Green
  setColor(0, 255, 0);
  delay(1000);
  
  // Blue
  setColor(0, 0, 255);
  delay(1000);
  
  // Yellow
  setColor(255, 255, 0);
  delay(1000);
  
  // Cyan
  setColor(0, 255, 255);
  delay(1000);
  
  // Magenta
  setColor(255, 0, 255);
  delay(1000);
  
  // White
  setColor(255, 255, 255);
  delay(1000);
}`,
  },
  {
    id: 'esp32-wifi',
    name: 'ESP32 WiFi Scan',
    description: 'Scan for WiFi networks with ESP32',
    board: 'esp32',
    code: `// ESP32 WiFi Scan Example
// Scans for available WiFi networks

#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(100);
  
  Serial.println("Setup done");
}

void loop() {
  Serial.println("Scanning for networks...");
  
  int n = WiFi.scanNetworks();
  Serial.println("Scan done");
  
  if (n == 0) {
    Serial.println("No networks found");
  } else {
    Serial.print(n);
    Serial.println(" networks found");
    
    for (int i = 0; i < n; ++i) {
      Serial.print(i + 1);
      Serial.print(": ");
      Serial.print(WiFi.SSID(i));
      Serial.print(" (");
      Serial.print(WiFi.RSSI(i));
      Serial.print(")");
      Serial.println((WiFi.encryptionType(i) == WIFI_AUTH_OPEN) ? " " : "*");
      delay(10);
    }
  }
  
  Serial.println("");
  delay(5000);
}`,
  },
];

export const boardOptions = [
  { id: 'arduino-uno', name: 'Arduino Uno', icon: 'Cpu' },
  { id: 'arduino-nano', name: 'Arduino Nano', icon: 'Cpu' },
  { id: 'arduino-mega', name: 'Arduino Mega', icon: 'Cpu' },
  { id: 'esp32', name: 'ESP32 DevKit', icon: 'Wifi' },
  { id: 'esp32-c3', name: 'ESP32-C3', icon: 'Wifi' },
  { id: 'esp32-s3', name: 'ESP32-S3', icon: 'Wifi' },
  { id: 'stm32', name: 'STM32', icon: 'Microchip' },
  { id: 'pi-pico', name: 'Raspberry Pi Pico', icon: 'Microchip' },
];

export const categoryIcons: Record<string, string> = {
  boards: 'Cpu',
  inputs: 'MousePointerClick',
  outputs: 'Lightbulb',
  displays: 'Monitor',
  sensors: 'Gauge',
  power: 'Battery',
  passive: 'Layers',
};
