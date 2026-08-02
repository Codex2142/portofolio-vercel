import type { ProjectMeta } from '@/types'

export const hydroponicProject: ProjectMeta = {
  slug: 'smart-hydroponic',
  title: 'Smart Hydroponic System',
  status: 'completed',
  featured: true,
  thumbnail: '/images/projects/hydroponic/thumb.svg',
  images: [
    '/images/projects/hydroponic/system.svg',
    '/images/projects/hydroponic/dashboard.svg',
    '/images/projects/hydroponic/app.svg',
  ],
  startDate: '2022-06',
  endDate: '2023-01',
  category: 'iot',
  technologies: [
    { name: 'Python', category: 'language' },
    { name: 'ESP32', category: 'platform' },
    { name: 'MQTT', category: 'tool' },
    { name: 'React Native', category: 'framework' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'TensorFlow', category: 'library' },
    { name: 'AWS IoT', category: 'cloud' },
  ],
  links: {
    github: 'https://github.com/akbarsadat/smart-hydroponic',
    documentation: 'https://docs.hydroponic.example.com',
  },
  contentKey: 'projects.content.smart-hydroponic',
  sections: [
    'objectives',
    'architecture',
    'features',
    'performance',
    'challenges',
    'lessonsLearned',
    'futureImprovements',
    'iotDetails',
  ],
  architectureTechnologies: [
    ['ESP32', 'Arduino', 'Sensors'],
    ['Mosquitto', 'AWS IoT Core'],
    ['Python', 'FastAPI', 'TensorFlow'],
    ['React Native', 'TypeScript'],
  ],
  featureStatuses: ['implemented', 'implemented', 'implemented', 'implemented', 'implemented'],
  performance: {
    responseTime: '< 500ms for sensor readings',
    uptime: '99.5%',
  },
  iotDetails: {
    hardware: [
      { name: 'ESP32 DevKit V1', description: '', quantity: 3 },
      { name: 'pH Sensor Module', description: '', quantity: 2 },
      { name: 'EC Sensor', description: '', quantity: 2 },
      { name: 'DHT22', description: '', quantity: 4 },
      { name: 'Peristaltic Pump', description: '', quantity: 4 },
      { name: 'Relay Module', description: '', quantity: 2 },
    ],
    sensors: [
      { name: 'pH Sensor', type: 'Analog', purpose: '' },
      { name: 'EC Sensor', type: 'Analog', purpose: '' },
      { name: 'DHT22', type: 'Digital', purpose: '' },
      { name: 'Water Level', type: 'Digital', purpose: '' },
    ],
    pinMapping: [
      { component: 'pH Sensor', pin: 'GPIO34', connection: 'Analog Input' },
      { component: 'EC Sensor', pin: 'GPIO35', connection: 'Analog Input' },
      { component: 'DHT22', pin: 'GPIO4', connection: 'OneWire' },
      { component: 'Pump 1', pin: 'GPIO25', connection: 'Relay Control' },
    ],
  },
  codeSnippet: {
    language: 'cpp',
    caption: 'ESP32 MQTT client for sensor data publishing',
    code: `// ESP32 code to read sensor data and publish to MQTT broker
#include <WiFi.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* mqtt_server = "your.mqtt.broker";
const int mqtt_port = 1883;

WiFiClient espClient;
PubSubClient client(espClient);

void setup_wifi() {
  delay(10);
  Serial.println("Connecting to WiFi..");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
}

void reconnect_mqtt() {
  while (!client.connected()) {
    Serial.print("Attempting MQTT connection...");
    if (client.connect("ESP32Client")) {
      Serial.println("connected");
    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 5 seconds");
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  setup_wifi();
  client.setServer(mqtt_server, mqtt_port);
}

void loop() {
  if (!client.connected()) {
    reconnect_mqtt();
  }
  client.loop();

  // Read sensor data (example)
  float ph = analogRead(GPIO34) * 3.3 / 4095.0; // Simulate pH sensor
  float ec = analogRead(GPIO35) * 3.3 / 4095.0; // Simulate EC sensor

  // Create JSON payload
  StaticJsonDocument<200> doc;
  doc["ph"] = ph;
  doc["ec"] = ec;
  doc["temperature"] = 25.5; // Example
  doc["humidity"] = 60.0;    // Example

  char jsonBuffer[200];
  serializeJson(doc, jsonBuffer);

  client.publish("hydroponic/sensor_data", jsonBuffer);
  Serial.print("Published: ");
  Serial.println(jsonBuffer);

  delay(5000);
}`,
  },
}

export default hydroponicProject
