import React from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaUsers,
  FaClipboardList,
  FaUserShield
} from 'react-icons/fa';
import '../assets/styles/AdminSidebar.css';

const AdminSidebar = () => {
  return (
    <div className='admin-sidebar'>
      <Nav className='flex-column'>
        <LinkContainer to='/admin/dashboard'>
          <Nav.Link>
            <FaTachometerAlt /> Dashboard
          </Nav.Link>
        </LinkContainer>
        <LinkContainer to='/admin/product-list'>
          <Nav.Link>
            <FaBoxOpen /> Products
          </Nav.Link>
        </LinkContainer>
        <LinkContainer to='/admin/user-list'>
          <Nav.Link>
            <FaUsers /> Users
          </Nav.Link>
        </LinkContainer>
        <LinkContainer to='/admin/order-list'>
          <Nav.Link>
            <FaClipboardList /> Orders
          </Nav.Link>
        </LinkContainer>
        <LinkContainer to='/admin/admin-list'>
          <Nav.Link>
            <FaUserShield /> Admins
          </Nav.Link>
        </LinkContainer>
      </Nav>
    </div>
  );
};

export default AdminSidebar;