# Composition & Layout Patterns for Motion Graphics

This reference documents proven layout architectures for technical and product motion graphics.

---

## 1. The Three-Tier Pipeline Layout (Architecture Flow)
Best for: Request flows, compiler pipelines, CI/CD, data streaming.

```
+-------------------------------------------------------------------------+
| [HEADER / CONTEXT BADGE] "ASP.NET Core Request Pipeline"                |
|                                                                         |
|  +--------------+       +-------------------------+      +------------+ |
|  |    CLIENT    | ====> |   MIDDLEWARE PIPELINE   | ===> | CONTROLLER | |
|  |  (Browser)   | <==== | [Auth] [Route] [Filter] | <=== | & DATABASE | |
|  +--------------+       +-------------------------+      +------------+ |
|                                                                         |
| [METRIC DOCK] Ingress Latency: 1.4ms | Status: 200 OK | Protocol: HTTP/2 |
+-------------------------------------------------------------------------+
```

### Coordinates (1920x1080):
- Header: `top: 80px, left: 120px`
- Stage Center: `top: 360px, height: 420px`
- Client Node: `x: 180px, width: 280px`
- Pipeline Container: `x: 540px, width: 840px`
- Destination Node: `x: 1460px, width: 280px`
- Bottom Telemetry Dock: `bottom: 70px, left: 120px, right: 120px`

---

## 2. Split Screen Editorial (Text + Hero Diagram)
Best for: Conceptual essays, philosophy of design, technical definitions.

```
+-------------------------------------------------------------------------+
|  LEFT (40% Width):                        RIGHT (60% Width):            |
|                                                                         |
|  [01 / PRINCIPLE]                         +--------------------------+  |
|  THE RUSSIAN DOLL PATTERN                 |                          |  |
|                                           |     HERO 3D DIAGRAM      |  |
|  Middleware components execute            |    OR ANIMATED STACK     |  |
|  in a concentric nesting order,           |                          |  |
|  passing execution down and               |                          |  |
|  unwinding on the return trip.            +--------------------------+  |
+-------------------------------------------------------------------------+
```

---

## 3. The Central Hub / Orchestration Topology
Best for: API Gateways, Message Brokers (Kafka/RabbitMQ), Orchestrators.

```
              [Microservice A]
                     ^
                     |
  [Client] ---> ( API GATEWAY ) ---> [Microservice B]
                     |
                     v
              [Microservice C]
```

Central node locked at `(960px, 540px)`. Radial children spaced at equal angular intervals with animated connector lines radiating outward.
