import React from "react";
import {
  SparklineComponent,
  Inject,
  SparklineTooltip,
} from "@syncfusion/ej2-react-charts";

const SparkLine = React.memo(
  ({ data, height, width, currentColor, color, type, id }) => {
    if (!data || data.length === 0) return null;
    return (
      <SparklineComponent
        id={id}
        height={height}
        width={width}
        fill={color}
        valueType="Numeric"
        lineWidth={1}
        border={{ color: currentColor, width: 2 }}
        dataSource={data}
        xName="xval"
        yName="yval"
        type={type}
        tooltipSettings={{
          visible: true,
          format: "${x}: data ${y}",
          trackLineSettings: {
            visible: true,
          },
        }}
      >
        <Inject services={[SparklineTooltip]} />
      </SparklineComponent>
    );
  }
);

export default SparkLine;
