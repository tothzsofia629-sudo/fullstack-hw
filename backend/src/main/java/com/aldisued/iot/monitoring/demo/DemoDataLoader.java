package com.aldisued.iot.monitoring.demo;

import com.aldisued.iot.monitoring.entity.Alert;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.entity.SensorType;
import com.aldisued.iot.monitoring.repository.AlertRepository;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("demo")
public class DemoDataLoader implements CommandLineRunner {

  private final SensorRepository sensorRepository;
  private final AlertRepository alertRepository;

  public DemoDataLoader(SensorRepository sensorRepository, AlertRepository alertRepository) {
    this.sensorRepository = sensorRepository;
    this.alertRepository = alertRepository;
  }

  @Override
  public void run(String... args) {
    if (sensorRepository.count() > 0) {
      return;
    }
    Sensor coldStorage = new Sensor("Cold Storage Thermometer", SensorType.TEMPERATURE);
    Sensor salesFloor = new Sensor("Sales Floor Thermometer", SensorType.TEMPERATURE);
    Sensor warehouse = new Sensor("Warehouse Hygrometer", SensorType.HUMIDITY);
    Sensor rooftop = new Sensor("Rooftop Barometer", SensorType.ATMOSPHERIC_PRESSURE);
    sensorRepository.saveAll(List.of(coldStorage, salesFloor, warehouse, rooftop));

    LocalDateTime now = LocalDateTime.now();
    alertRepository.saveAll(List.of(
        new Alert("Temperature above 8 °C", now.minusHours(3), coldStorage),
        new Alert("Humidity above 70 %", now.minusHours(2), warehouse),
        new Alert("Temperature above 8 °C", now.minusMinutes(30), coldStorage)
    ));
  }
}
