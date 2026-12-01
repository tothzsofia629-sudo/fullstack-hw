package com.aldisued.iot.monitoring.controller;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.aldisued.iot.monitoring.IntegrationTestBase;
import com.aldisued.iot.monitoring.entity.Alert;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.entity.SensorType;
import com.aldisued.iot.monitoring.repository.AlertRepository;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import java.time.LocalDateTime;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

public class AlertControllerTests extends IntegrationTestBase {

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private SensorRepository sensorRepository;

  @Autowired
  private AlertRepository alertRepository;

  @AfterEach
  public void cleanUp() {
    alertRepository.deleteAll();
    sensorRepository.deleteAll();
  }

  @Test
  public void verifyAlertsAreListedNewestFirst() throws Exception {
    Sensor sensor = sensorRepository.save(new Sensor("Test sensor", SensorType.TEMPERATURE));
    alertRepository.save(new Alert("Older alert", LocalDateTime.parse("2026-12-01T10:00:00"), sensor));
    alertRepository.save(new Alert("Newer alert", LocalDateTime.parse("2026-12-01T12:00:00"), sensor));

    mockMvc.perform(MockMvcRequestBuilders.get("/alerts"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(2))
        .andExpect(jsonPath("$[0].id").isNumber())
        .andExpect(jsonPath("$[0].sensorId").value(sensor.getId().toString()))
        .andExpect(jsonPath("$[0].message").value("Newer alert"))
        .andExpect(jsonPath("$[0].timestamp").value("2026-12-01T12:00:00"))
        .andExpect(jsonPath("$[0].sensor").doesNotExist())
        .andExpect(jsonPath("$[1].message").value("Older alert"));
  }

  @Test
  public void verifyOnlyTheLatestFiftyAlertsAreListed() throws Exception {
    Sensor sensor = sensorRepository.save(new Sensor("Test sensor", SensorType.TEMPERATURE));
    LocalDateTime start = LocalDateTime.parse("2026-12-01T00:00:00");
    for (int minute = 0; minute <= 50; minute++) {
      alertRepository.save(new Alert("Alert " + minute, start.plusMinutes(minute), sensor));
    }

    mockMvc.perform(MockMvcRequestBuilders.get("/alerts"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(50))
        .andExpect(jsonPath("$[0].message").value("Alert 50"))
        .andExpect(jsonPath("$[49].message").value("Alert 1"));
  }
}
