import React from "react";
import dynamic from "next/dynamic";
import { Tab, TabList, TabPanel } from "react-tabs";

// Disable SSR for Tabs to fix hydration warning
const Tabs = dynamic(
  () => import("react-tabs").then((mod) => mod.Tabs),
  { ssr: false }
);

const Info = ({ ingredients, weight, delivery }) => (
  <Tabs>
    <TabList>
      <Tab>Description</Tab>
      <Tab>Additional Information</Tab>
    </TabList>

    <TabPanel>
      <h2>Ingredients</h2>
      <p>{ingredients}</p>
    </TabPanel>

    <TabPanel>
      <h2>Additional Information</h2>
      <table className="additional-info">
        <tbody>
          <tr>
            <th>Weight:</th>
            <td>{weight}</td>
          </tr>
          <tr>
            <th>Delivery:</th>
            <td>{delivery}</td>
          </tr>
        </tbody>
      </table>
    </TabPanel>
  </Tabs>
);

export default Info;
