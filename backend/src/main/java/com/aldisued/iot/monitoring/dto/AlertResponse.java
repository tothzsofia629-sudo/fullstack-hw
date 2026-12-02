package com.aldisued.iot.monitoring.dto;

import com.aldisued.iot.monitoring.entity.Alert;
import java.time.LocalDateTime;
import java.util.UUID;

public record AlertResponse(
    Long id,
    UUID sensorId,
    String message,
    LocalDateTime timestamp
) {

  public static AlertResponse from(Alert alert) {
    return new AlertResponse(
        alert.getId(),
        alert.getSensor().getId(),
        alert.getMessage(),
        alert.getTimestamp()
    );
  }
}
