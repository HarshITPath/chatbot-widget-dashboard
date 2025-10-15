import React, { useMemo } from "react";
import Table from "../components/custom-table";
import { Box, Typography } from "@mui/material";

const LandingPage = () => {
  const columns = useMemo(
    () => [
      {
        id: "id",
        fieldName: "id",
        headAlign: "left",
        colSx: { width: 40 },
        label: "#",
        // render: ({ index }) => (current_page - 1) * 10 + (index + 1),
      },
      {
        id: "session_id",
        fieldName: "session_id",
        label: "Session ID",
        render: ({ rowData }) => {
          return (
            <Box>
              <Typography color="#B9B9C3" fontSize={12} fontWeight={400}>
                #{rowData?.id}
              </Typography>
            </Box>
          );
        },
      },
      {
        id: "name",
        fieldName: "name",
        label: "Name",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
      {
        id: "email_id",
        fieldName: "email_id",
        label: "Email ID",
        render: ({ rowData }) => {
          return (
            <Typography
              display="flex"
              alignItems="center"
              fontSize={14}
              color="#6E6B7B"
              fontWeight={400}
            >
              {rowData?.user?.email}{" "}
            </Typography>
          );
        },
      },
      {
        id: "country",
        fieldName: "country",
        label: "Country",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
      {
        id: "ip_address",
        fieldName: "ip_address",
        label: "IP Address",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
      {
        id: "last_message_time",
        fieldName: "last_message_time",
        label: "Last Message Time",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
      {
        id: "total_messages",
        fieldName: "total_messages",
        label: "Total Messages",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
      {
        id: "created_at",
        fieldName: "created_at",
        label: "Created At",
        render: ({ rowData }) => {
          return (
            <Typography fontSize={14} color="#6E6B7B" fontWeight={400}>
              {rowData?.name}
            </Typography>
          );
        },
      },
    ],
    []
  );

  const data = [
    {
      id: 152,
      driver_type: "Agency Driver",
      user_id: 301,
      agency_id: 62,
      status: "active",
      user: {
        id: 301,
        first_name: "Ronak",
        last_name: "Kapadi",
        mobile: "9714170940",
        country_code: "+91",
        email: "rocks@yopmail.com",
        city: "As Pontes de García Rodríguez",
        profile: "/driver_document/286/1732276095091-flora.png",
        status: "active",
      },
    },
    {
      id: 157,
      driver_type: "Agency Driver",
      user_id: 306,
      agency_id: 62,
      status: "active",
      user: {
        id: 306,
        first_name: "Tonny",
        last_name: "Stark",
        mobile: "9714170940",
        country_code: "+91",
        email: "tonny@yopmail.com",
        city: "Aia",
        profile: "/driver_document/286/1732515038962-hanuman.webp",
        status: "active",
      },
    },
    {
      id: 198,
      driver_type: "Agency Driver",
      user_id: 381,
      agency_id: 62,
      status: "active",
      user: {
        id: 381,
        first_name: "Sanjay",
        last_name: "Punani",
        mobile: "600000000",
        country_code: "+34",
        email: "hanumandriver@yopmail.com",
        city: "Agrón",
        profile: null,
        status: "active",
      },
    },
    {
      id: 213,
      driver_type: "Agency Driver",
      user_id: 423,
      agency_id: 62,
      status: "active",
      user: {
        id: 423,
        first_name: "Ronak",
        last_name: "Kapdi",
        mobile: "600000000",
        country_code: "+34",
        email: "learner@yopmail.com",
        city: "Aguatón",
        profile:
          "/driver_document/286/1750929730051-Screenshot 2025-06-20 at 12.47.46 PM.png",
        status: "active",
      },
    },
  ];
  
  return (
    <Table
      {...{
        title: "Chat Information",
        columns,
        rows: data,
        showActionBar: true,
        // total_data,
        // pagination: params,
        // loading,
        // handlePagination: updatePagination,
      }}
    />
  );
};

export default LandingPage;
