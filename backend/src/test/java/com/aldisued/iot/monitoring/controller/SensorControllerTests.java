package com.aldisued.iot.monitoring.controller;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.aldisued.iot.monitoring.IntegrationTestBase;
import com.aldisued.iot.monitoring.dto.SensorDto;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.entity.SensorType;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

public class SensorControllerTests extends IntegrationTestBase {

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private ObjectMapper objectMapper;

  @Autowired
  private SensorRepository sensorRepository;

  @AfterEach
  public void cleanUp() {
    sensorRepository.deleteAll();
  }

  @Test
  public void verifySensorsAreListedByName() throws Exception {
    sensorRepository.save(new Sensor("Sensor B", SensorType.HUMIDITY));
    Sensor sensorA = sensorRepository.save(new Sensor("Sensor A", SensorType.TEMPERATURE));

    mockMvc.perform(MockMvcRequestBuilders.get("/sensors"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(2))
        .andExpect(jsonPath("$[0].id").value(sensorA.getId().toString()))
        .andExpect(jsonPath("$[0].name").value("Sensor A"))
        .andExpect(jsonPath("$[0].type").value("TEMPERATURE"))
        .andExpect(jsonPath("$[0].sensorReadings").doesNotExist())
        .andExpect(jsonPath("$[1].name").value("Sensor B"));
  }

  @Test
  public void verifySavedSensorResponse() throws Exception {
    var sensorDto = new SensorDto("Test sensor", SensorType.TEMPERATURE);

    mockMvc.perform(MockMvcRequestBuilders.post("/sensors")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(sensorDto)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.id").isString())
        .andExpect(jsonPath("$.name").value("Test sensor"))
        .andExpect(jsonPath("$.type").value("TEMPERATURE"))
        .andExpect(jsonPath("$.sensorReadings").doesNotExist());
  }
}
