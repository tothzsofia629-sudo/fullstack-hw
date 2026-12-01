package com.aldisued.iot.monitoring.controller;

import com.aldisued.iot.monitoring.dto.SensorDto;
import com.aldisued.iot.monitoring.dto.SensorResponse;
import com.aldisued.iot.monitoring.service.SensorService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/sensors")
public class SensorController {

  private final SensorService sensorService;

  public SensorController(SensorService sensorService) {
    this.sensorService = sensorService;
  }

  @GetMapping
  public List<SensorResponse> findAllSensors() {
    return sensorService.findAllSensors().stream()
        .map(SensorResponse::from)
        .toList();
  }

  @PostMapping
  public SensorResponse saveSensor(@Valid @RequestBody SensorDto sensorDto) {
    return SensorResponse.from(sensorService.saveSensor(sensorDto));
  }
}
