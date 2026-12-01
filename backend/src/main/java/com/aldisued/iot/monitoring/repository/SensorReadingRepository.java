package com.aldisued.iot.monitoring.repository;

import com.aldisued.iot.monitoring.entity.SensorReading;
import com.aldisued.iot.monitoring.entity.SensorType;
import java.time.LocalDateTime;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface SensorReadingRepository extends JpaRepository<SensorReading, Long> {

  @Query("""
      select avg(r.value) from SensorReading r
      where r.sensor.type = :sensorType
      and r.timestamp between :from and :to
      """)
  Optional<Double> findAverageValueBySensorType(SensorType sensorType, LocalDateTime from,
      LocalDateTime to);
}
