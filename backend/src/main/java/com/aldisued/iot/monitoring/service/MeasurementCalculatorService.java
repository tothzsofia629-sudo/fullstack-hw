package com.aldisued.iot.monitoring.service;


import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class MeasurementCalculatorService {

  public List<Double> filterByAverageDeviation(List<Double> values, Double deviation) {
    if (deviation.isNaN() || deviation < 0.0 || deviation > 1.0) {
      throw new IllegalArgumentException(
          "Deviation must be between 0.0 and 1.0, but was: " + deviation);
    }
    if (values.isEmpty()) {
      return List.of();
    }
    double average = values.stream().mapToDouble(Double::doubleValue).average().getAsDouble();
    double allowedDifference = Math.abs(average) * deviation;
    return values.stream()
        .filter(value -> Math.abs(value - average) <= allowedDifference)
        .toList();
  }

  public List<Double> getMovingAverage(List<Double> data, int windowSize) {
    // TODO: Task 10
    return List.of();
  }

}
