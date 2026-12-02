package com.aldisued.iot.monitoring.repository;

import com.aldisued.iot.monitoring.entity.Alert;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface AlertRepository extends JpaRepository<Alert, Long> {

  @Query("""
      select a from Alert a
      where a.sensor.id = :sensorId
      order by a.timestamp desc, a.id desc
      limit 1
      """)
  Optional<Alert> findLatestBySensorId(UUID sensorId);

  List<Alert> findTop50ByOrderByTimestampDescIdDesc();
}
