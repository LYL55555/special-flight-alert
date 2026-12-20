// The hosted frontend reads the schedule from the visitor's network.
// No tunnel, shared cloud proxy or local server is contacted by this route.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(410).json({
    status: "degraded", error_code: "local_only", flights: [],
    message: "Use the hosted browser scanner or run the local API via python run.py."
  });
}
