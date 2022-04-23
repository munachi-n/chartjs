class SimpleChart {
  constructor(canvasId, data) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.data = data;
    this.draw();
  }
  draw() {
    const max = Math.max(...this.data.values);
    const barWidth = this.canvas.width / this.data.labels.length - 10;
    this.ctx.fillStyle = '#3498db';
    this.data.values.forEach((val, i) => {
      const barHeight = (val / max) * this.canvas.height * 0.8;
      const x = i * (barWidth + 10) + 5;
      const y = this.canvas.height - barHeight;
      this.ctx.fillRect(x, y, barWidth, barHeight);
    });
  }
  update(data) {
    this.data = data;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.draw();
  }
}
export default SimpleChart;
