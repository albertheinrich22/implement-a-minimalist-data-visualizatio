class MinimalDataVisController {
  constructor(data, containerElement) {
    this.data = data;
    this.containerElement = containerElement;
    this.chart = null;
  }

  render() {
    const chartData = this.prepareData();
    this.containerElement.innerHTML = "";
    this.chart = this.createChart(chartData);
    this.containerElement.appendChild(this.chart);
  }

  prepareData() {
    return this.data.map((item) => ({ x: item.date, y: item.value }));
  }

  createChart(data) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "300");

    const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "steelblue");
    line.setAttribute("stroke-width", "2");

    const xScale = (x) => x * 10;
    const yScale = (y) => 300 - y * 10;

    const points = data.map((point) => `${xScale(point.x)},${yScale(point.y)}`);
    line.setAttribute("points", points.join(" "));

    svg.appendChild(line);
    return svg;
  }
}

// Test case
const data = [
  { date: 1, value: 10 },
  { date: 2, value: 20 },
  { date: 3, value: 30 },
  { date: 4, value: 20 },
  { date: 5, value: 10 },
];

const container = document.getElementById("chart-container");
const controller = new MinimalDataVisController(data, container);
controller.render();