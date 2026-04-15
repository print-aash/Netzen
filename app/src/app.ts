import SpeedTest from "@cloudflare/speedtest";
const btn = document.querySelector("#button") as HTMLButtonElement;
const clientDiv = document.querySelector("#client-data") as HTMLDivElement;
const test = new SpeedTest({ autoStart: false });
clientDiv.replaceChildren();
test.onResultsChange = () => {
  const s = test.results.getSummary();
  if (s.download) {
    document.getElementById("download")!.innerHTML =
      `<i data-lucide="cloud-download"></i> Download Speed: ${(s.download / 1e6).toFixed(1)} Mbps`;
  }

  if (s.upload) {
    document.getElementById("upload")!.innerHTML =
      `<i data-lucide="cloud-upload"></i> Upload Speed: ${(s.upload / 1e6).toFixed(1)} Mbps`;
  }

  if (s.latency) {
    document.getElementById("latency")!.innerHTML =
      `<i data-lucide="activity"></i> Latency: ${s.latency.toFixed(0)} ms`;
  }
  // @ts-ignore
  lucide.createIcons();
};
test.onFinish = () => {
  btn.disabled = false;
  btn.style.cursor = "pointer";
};

export const App = () => {
  btn.addEventListener("click", async () => {
    try {
      clientDiv.innerHTML = "";
      btn.disabled = true;
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();
      const p1 = document.createElement("p")!;
      p1.innerText = `Your IP: ${data.ip}`;
      const p2Isp = document.createElement("p")!;
      p2Isp.innerText = `Isp: ${data.org}`;
      const p3City = document.createElement("p")!;
      const p4region = document.createElement("p")!;
      p4region.innerText = `Region: ${data.region}`;
      p3City.innerText = `City: ${data.city}`;
      clientDiv.appendChild(p1);
      clientDiv.appendChild(p2Isp);
      clientDiv.appendChild(p3City);
      clientDiv.appendChild(p4region);
      const lat = data.latitude;
      const lon = data.longitude;

      const iframe = document.createElement("iframe");
      iframe.src = `https://maps.google.com/maps?q=${lat},${lon}&z=13&output=embed`;
      iframe.width = "400";
      iframe.height = "300";
      iframe.style.border = "black";

      clientDiv.appendChild(iframe);

      test.restart();
      btn.style.cursor = "not-allowed";
    } catch {
      console.error(Error);
      btn.disabled = false;
      btn.style.cursor = "pointer";
    }
  });
};
