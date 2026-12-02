package com.aldisued.iot.monitoring.controller;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.aldisued.iot.monitoring.IntegrationTestBase;
import com.aldisued.iot.monitoring.dto.SensorReadingDto;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.entity.SensorType;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

public class SensorReadingControllerTests extends IntegrationTestBase {

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private ObjectMapper objectMapper;

  @Autowired
  private SensorRepository sensorRepository;

  @Test
  public void verifySavedReadingResponse() throws Exception {
    Sensor sensor = sensorRepository.save(new Sensor("Test sensor", SensorType.TEMPERATURE));
    var sensorReadingDto = new SensorReadingDto(
        sensor.getId(),
        21.5,
        LocalDateTime.parse("2026-11-30T15:40:12")
    );

    mockMvc.perform(MockMvcRequestBuilders.post("/sensor-readings")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(sensorReadingDto)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.id").isNumber())
        .andExpect(jsonPath("$.sensorId").value(sensor.getId().toString()))
        .andExpect(jsonPath("$.value").value(21.5))
        .andExpect(jsonPath("$.timestamp").value("2026-11-30T15:40:12"))
        .andExpect(jsonPath("$.sensor").doesNotExist());
  }

  @ParameterizedTest
  @ValueSource(strings = {
      """
      {"value": 21.5, "timestamp": "2026-11-30T15:40:12"}
      """,
      """
      {"sensorId": "00000000-0000-0000-0000-000000000000", "timestamp": "2026-11-30T15:40:12"}
      """,
      """
      {"sensorId": "00000000-0000-0000-0000-000000000000", "value": 21.5}
      """
  })
  public void verifyIncompleteReadingIsRejected(String requestBody) throws Exception {
    mockMvc.perform(MockMvcRequestBuilders.post("/sensor-readings")
            .contentType(MediaType.APPLICATION_JSON)
            .content(requestBody))
        .andExpect(status().isBadRequest());
  }
}
