import React from 'react';
import { Composition, Sequence, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import {
  GridBackground,
  AuroraGlow,
  BrowserWindow,
  ServerRackView,
  MiddlewareStack,
  CodeBlock,
  MetricBadge,
  EditorialTitle,
} from '../../components';
import {
  FadeIn,
  SlideIn,
  ScaleReveal,
  KineticHeadline,
  VirtualCamera,
  FilmGrain,
  ScanlineMesh,
} from '../../presets';

/**
 * 30-Second Premium Animated Explainer:
 * "How an HTTP Request Travels Through ASP.NET Core"
 * 900 Frames @ 30 FPS (1920x1080)
 */
export const HttpRequestExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic Camera Zoom/Pan based on global timeline
  const cameraZoom = interpolate(
    frame,
    [0, 120, 270, 600, 750, 900],
    [1.0, 1.05, 1.15, 1.1, 1.0, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#090D16', overflow: 'hidden', position: 'relative' }}>
      {/* Global Background Systems */}
      <GridBackground type="dots" gridSize={48} color="rgba(56, 189, 248, 0.1)" />
      <AuroraGlow primaryColor="#1E3A8A" secondaryColor="#4C1D95" intensity={0.2} />
      <FilmGrain opacity={0.05} />
      <ScanlineMesh opacity={0.06} />

      <VirtualCamera zoom={cameraZoom}>
        {/* =========================================================================
            SCENE 1: Client Ingress Hook (Frames 0 - 140 / 0s - 4.6s)
            ========================================================================= */}
        <Sequence from={0} durationInFrames={140}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="01"
              category="CLIENT INGRESS"
              headline="How an HTTP Request Travels Through ASP.NET Core"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SlideIn direction="up" distance={80} delay={15}>
                <BrowserWindow url="https://api.internal/checkout" width={760} height={380}>
                  <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ backgroundColor: '#2563EB', color: '#FFF', padding: '6px 12px', borderRadius: '6px', fontWeight: 800, fontSize: '13px' }}>
                        POST
                      </span>
                      <span style={{ color: '#E2E8F0', fontFamily: 'monospace', fontSize: '16px' }}>
                        /api/v1/checkout
                      </span>
                    </div>

                    <div style={{ backgroundColor: '#0A0F1D', padding: '16px', borderRadius: '8px', border: '1px solid #1E293B', fontFamily: 'monospace', fontSize: '13px', color: '#94A3B8' }}>
                      {`{ "userId": "usr_9921", "amount": 250.00, "currency": "USD" }`}
                    </div>

                    <MetricBadge label="Payload Size" value="284 Bytes" color="#38BDF8" delay={30} />
                  </div>
                </BrowserWindow>
              </SlideIn>

              {/* Inbound Packet Animation */}
              <ScaleReveal delay={45}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: '#38BDF8',
                      boxShadow: '0 0 32px #38BDF8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#000',
                      fontWeight: 900,
                      fontSize: '18px',
                    }}
                  >
                    HTTP
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.1em' }}>
                    TCP PACKET STREAM
                  </span>
                </div>
              </ScaleReveal>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <MetricBadge label="Protocol" value="HTTP/2 over TLS" color="#10B981" delay={20} />
              <MetricBadge label="Target Server" value="Kestrel Socket" color="#6366F1" delay={25} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 2: The Gateway — Kestrel Web Server (Frames 130 - 300 / 4.3s - 10s)
            ========================================================================= */}
        <Sequence from={130} durationInFrames={170}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="02"
              category="HOST LAYER"
              headline="Kestrel Receives & Parses the Raw Socket"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SlideIn direction="left" distance={100} delay={5}>
                <ServerRackView
                  serverName="KESTREL REVERSE PROXY :: SOCKET LISTENER"
                  units={4}
                  activeUnitIndex={0}
                  width={460}
                />
              </SlideIn>

              <SlideIn direction="right" distance={100} delay={15}>
                <CodeBlock
                  filename="KestrelSocketEngine.cs"
                  width={680}
                  lines={[
                    { num: 1, code: "// Raw TCP Socket converted to managed HttpContext", color: '#64748B' },
                    { num: 2, code: "var context = new DefaultHttpContext(features);", color: '#38BDF8', highlight: true },
                    { num: 3, code: "context.Request.Path = \"/api/v1/checkout\";", color: '#E2E8F0' },
                    { num: 4, code: "context.Request.Headers[\"Host\"] = \"api.internal\";", color: '#E2E8F0' },
                    { num: 5, code: "await _pipeline.Invoke(context);", color: '#10B981', highlight: true },
                  ]}
                />
              </SlideIn>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <MetricBadge label="Throughput" value="1.2M RPS Capacity" color="#38BDF8" delay={20} />
              <MetricBadge label="Memory Alloc" value="0 Bytes (Socket pooling)" color="#10B981" delay={25} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 3: The Russian-Doll Middleware Pipeline (Frames 290 - 620 / 9.6s - 20.6s)
            ========================================================================= */}
        <Sequence from={290} durationInFrames={330}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="03"
              category="PIPELINE EXECUTION"
              headline="The Concentric Middleware Pipeline"
            />

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <MiddlewareStack
                width={860}
                activeStep={Math.floor(((frame - 290) / 330) * 8)}
                layers={[
                  { name: 'UseExceptionHandler()', desc: 'Catches unhandled errors & generates safe 500 responses', color: '#EF4444' },
                  { name: 'UseHsts() & UseHttpsRedirection()', desc: 'Enforces secure TLS transport protocols', color: '#38BDF8' },
                  { name: 'UseRouting()', desc: 'Matches request route against Endpoint Metadata Table', color: '#8B5CF6' },
                  { name: 'UseAuthentication() & UseAuthorization()', desc: 'Validates JWT Bearer Token claims & permissions', color: '#F59E0B' },
                ]}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <MetricBadge label="Pattern" value="Russian-Doll / Onion Model" color="#8B5CF6" delay={15} />
              <MetricBadge label="Branch Status" value="Claims Validated :: Authorized" color="#10B981" delay={30} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 4: Endpoint Execution & Controller (Frames 610 - 770 / 20.3s - 25.6s)
            ========================================================================= */}
        <Sequence from={610} durationInFrames={160}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="04"
              category="BUSINESS LOGIC"
              headline="Endpoint Execution & Data Persistence"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SlideIn direction="left" distance={80} delay={10}>
                <CodeBlock
                  filename="CheckoutEndpoint.cs"
                  width={640}
                  lines={[
                    { num: 1, code: "app.MapPost(\"/api/v1/checkout\", async (OrderDto dto) => {", color: '#6366F1' },
                    { num: 2, code: "    var order = await orderService.CreateAsync(dto);", color: '#E2E8F0', highlight: true },
                    { num: 3, code: "    return Results.Ok(new { OrderId = order.Id });", color: '#10B981' },
                    { num: 4, code: "});", color: '#6366F1' },
                  ]}
                />
              </SlideIn>

              <ScaleReveal delay={25}>
                <div style={{ backgroundColor: '#1E293B', border: '2px solid #10B981', borderRadius: '16px', padding: '32px', textAlign: 'center', boxShadow: '0 0 30px rgba(16, 185, 129, 0.25)' }}>
                  <div style={{ fontSize: '48px', fontWeight: 900, color: '#10B981' }}>
                    200 OK
                  </div>
                  <div style={{ fontSize: '14px', color: '#94A3B8', marginTop: '8px', fontFamily: 'monospace' }}>
                    Content-Type: application/json
                  </div>
                </div>
              </ScaleReveal>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <MetricBadge label="DB Execution" value="PostgreSQL 1.4ms" color="#38BDF8" delay={15} />
              <MetricBadge label="Serialization" value="System.Text.Json (SourceGen)" color="#10B981" delay={20} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 5: Response Unwinding & Outro Synthesis (Frames 760 - 900 / 25.3s - 30s)
            ========================================================================= */}
        <Sequence from={760} durationInFrames={140}>
          <div style={{ position: 'absolute', inset: 0, padding: '120px 140px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '28px' }}>
            <ScaleReveal delay={10}>
              <div
                style={{
                  padding: '8px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid #38BDF8',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#38BDF8',
                  letterSpacing: '0.15em',
                }}
              >
                ASP.NET CORE ARCHITECTURE
              </div>
            </ScaleReveal>

            <KineticHeadline
              title="Fast. Modular. Bi-Directional."
              subtitle="The request journey completes in sub-millisecond precision."
              delay={20}
              highlightWords={['Fast.', 'Modular.', 'Bi-Directional.']}
              highlightColor="#38BDF8"
            />

            <SlideIn direction="up" distance={40} delay={40}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <MetricBadge label="Total Latency" value="2.1ms Roundtrip" color="#10B981" delay={45} />
                <MetricBadge label="Pipeline Overhead" value="< 50 Microseconds" color="#38BDF8" delay={50} />
              </div>
            </SlideIn>
          </div>
        </Sequence>
      </VirtualCamera>
    </div>
  );
};
