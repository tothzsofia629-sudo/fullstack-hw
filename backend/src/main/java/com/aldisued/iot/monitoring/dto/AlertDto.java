package com.aldisued.iot.monitoring.dto;

import com.aldisued.iot.monitoring.entity.Alert;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import java.util.UUID;

public record AlertDto(
    UUID sensorId,
    String message,
    @JsonFormat(shape = JsonFormat.Shape.STRING) LocalDateTime timestamp
) {

  public static AlertDto from(Alert alert) {
    return new AlertDto(
        alert.getSensor().getId(),
        alert.getMessage(),
        alert.getTimestamp()
    );
  }
}
