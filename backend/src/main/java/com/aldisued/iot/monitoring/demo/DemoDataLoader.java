package com.aldisued.iot.monitoring.demo;

import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.entity.SensorType;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("demo")
public class DemoDataLoader implements CommandLineRunner {

  private final SensorRepository sensorRepository;

  public DemoDataLoader(SensorRepository sensorRepository) {
    this.sensorRepository = sensorRepository;
  }

  @Override
  public void run(String... args) {
    if (sensorRepository.count() > 0) {
      return;
    }
    sensorRepository.saveAll(List.of(
        new Sensor("Cold Storage Thermometer", SensorType.TEMPERATURE),
        new Sensor("Sales Floor Thermometer", SensorType.TEMPERATURE),
        new Sensor("Warehouse Hygrometer", SensorType.HUMIDITY),
        new Sensor("Rooftop Barometer", SensorType.ATMOSPHERIC_PRESSURE)
    ));
  }
}
