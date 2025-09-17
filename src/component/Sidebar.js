import React from 'react';
import './Sidebar.css';
const SidebarElement = () => {
  return (
    <div className='sidebar'>
      <div>
        <table>
          <tbody>
            <tr>
              <td>home</td>
            </tr>
            <tr>
              <td>contact</td>
            </tr>
            <tr>
              <td>about</td>
            </tr>
            <tr>
              <td>settings</td>
            </tr>
            <tr>
              <td>services</td>
            </tr>
            <tr>
              <td>more</td>
            </tr>
            <tr>
              <td>support</td>
            </tr>
            <tr>
              <td>partners</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default SidebarElement;