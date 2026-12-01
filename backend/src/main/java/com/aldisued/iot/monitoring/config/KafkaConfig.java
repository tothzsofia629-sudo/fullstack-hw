package com.aldisued.iot.monitoring.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.support.converter.JsonMessageConverter;
import org.springframework.kafka.support.converter.RecordMessageConverter;

@Configuration
public class KafkaConfig {

  @Bean
  public RecordMessageConverter kafkaMessageConverter(ObjectMapper objectMapper) {
    return new JsonMessageConverter(objectMapper);
  }
}
