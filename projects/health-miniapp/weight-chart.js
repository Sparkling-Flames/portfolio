"use strict";

// The report page supplies uni.createCanvasContext("weightChart", this).
function createWeightChart(chartData, width = 350, height = 200) {
  return {
    chartData,
    weightChartWidth: width,
    weightChartHeight: height,
    weightChartPaddingX: 30,
    weightChartPaddingY: 20,
    get xStep() {
      const pointCount = Math.max(this.chartData.length - 1, 1);
      const availableWidth = Math.max(
        0,
        this.weightChartWidth - this.weightChartPaddingX * 2
      );
      return availableWidth / pointCount;
    },
    get weightDots() {
      const validData = this.chartData
        .map((d, i) => ({ ...d, index: i }))
        .filter((d) => d.weight);
      if (validData.length === 0) return [];

      let minW = Math.min(...validData.map((d) => d.weight));
      let maxW = Math.max(...validData.map((d) => d.weight));

      minW = minW - 2;
      maxW = maxW + 2;
      const range = maxW - minW || 1;
      const chartHeight = this.weightChartHeight - this.weightChartPaddingY * 2;

      return validData.map((d) => {
        const x = this.weightChartPaddingX + d.index * this.xStep;
        const y =
          this.weightChartPaddingY +
          chartHeight -
          ((d.weight - minW) / range) * chartHeight;
        return { x, y, val: d.weight };
      });
    },
    drawWeightChart(ctx) {
      const dots = this.weightDots;
      if (dots.length === 0) return;

      const width = this.weightChartWidth;
      const height = this.weightChartHeight;
      const paddingX = this.weightChartPaddingX;
      const paddingY = this.weightChartPaddingY;

      ctx.clearRect(0, 0, width, height);

      ctx.setStrokeStyle("#eeeeee");
      ctx.setLineWidth(1);
      ctx.beginPath();
      ctx.moveTo(paddingX, paddingY);
      ctx.lineTo(width - paddingX, paddingY);
      ctx.moveTo(paddingX, height - paddingY);
      ctx.lineTo(width - paddingX, height - paddingY);
      ctx.stroke();

      ctx.setStrokeStyle("#6c5ce7");
      ctx.setLineWidth(3);
      ctx.setLineCap("round");
      ctx.setLineJoin("round");
      ctx.beginPath();

      dots.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      ctx.setTextAlign("center");
      dots.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
        ctx.setFillStyle("#ffffff");
        ctx.setStrokeStyle("#6c5ce7");
        ctx.setLineWidth(2);
        ctx.fill();
        ctx.stroke();

        ctx.setFillStyle("#6c5ce7");
        ctx.setFontSize(10);
        ctx.fillText(String(p.val), p.x, p.y - 10);
      });

      ctx.setFillStyle("#999999");
      ctx.setFontSize(10);
      ctx.setTextAlign("center");
      this.chartData.forEach((item, i) => {
        const x = paddingX + i * this.xStep;
        ctx.fillText(item.date, x, height - paddingY / 2);
      });

      ctx.draw();
    },
  };
}

module.exports = { createWeightChart };
