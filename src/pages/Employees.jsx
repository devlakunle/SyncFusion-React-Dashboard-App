import React from "react";
import {
  GridComponent,
  ColumnsDirective,
  Sort,
  Page,
  Toolbar,
  Inject,
  ColumnDirective,
} from "@syncfusion/ej2-react-grids";
import { employeesData, employeesGrid } from "../data/dummy";
import { Header } from "../components";

const Employees = () => {
  return (
    <div className="m-2 md:m-10 p-2 md:p-10 mt-24 bg-white rounded-3xl">
      <Header category="Page" title="Employees" />
      <GridComponent
        id="gridcomp"
        dataSource={employeesData}
        allowPaging
        allowSorting
        toolbar={['Search']}
        width="auto" 
      >
        <ColumnsDirective>
          {employeesGrid.map((items, index) => (
            <ColumnDirective key={index} {...items} />
          ))}
        </ColumnsDirective>
        <Inject services={[Page, Sort, Toolbar]} />
      </GridComponent>
    </div>
  );
};

export default Employees;
