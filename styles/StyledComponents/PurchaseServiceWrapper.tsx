'use client';
import { Box, styled } from '@mui/material';

export const PurchaseServiceWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 40px 0 80px 0;
  width: 100%;

  .purchase-card-container {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    padding: 40px 48px;
    box-shadow: 0 10px 30px rgba(27, 31, 59, 0.05);

    @media (max-width: 600px) {
      padding: 24px 18px;
    }

    .service-main-heading {
      font-size: 26px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 20px;
    }

    /* Top Summary Banner */
    .summary-banner-box {
      background: linear-gradient(135deg, #FAF3E8 0%, #F5EDE4 100%);
      border: 1px solid #E5DCCF;
      border-radius: 20px;
      padding: 16px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 32px;

      @media (max-width: 600px) {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
      }

      .channel-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 20px;
        font-weight: 700;
        color: #C1440E;

        svg {
          color: #C1440E;
        }
      }

      .price-chip {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 6px 24px;
        border-radius: 12px;
        font-size: 16px;
        font-weight: 700;
        box-shadow: 0 4px 12px rgba(193, 68, 14, 0.25);
      }

      .extension-text {
        font-size: 14px;
        color: #6B5D54;
        font-weight: 500;

        span {
          color: #C1440E;
          font-weight: 700;
          margin-left: 4px;
        }
      }
    }

    /* Section Subheadings */
    .section-sub-title {
      font-size: 17px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 12px;
    }

    /* Date Selector Box */
    .date-selector-box {
      border: 1px solid #E5DCCF;
      border-radius: 20px;
      padding: 20px 24px;
      margin-bottom: 28px;
      background-color: #FFFFFF;

      .month-year-label {
        text-align: center;
        font-size: 16px;
        font-weight: 700;
        color: #1A1A1A;
        margin-bottom: 16px;
      }

      .days-strip-row {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 12px;
        text-align: center;

        .day-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          padding: 8px 4px;
          border-radius: 16px;
          transition: all 0.2s ease;

          .day-name {
            font-size: 13px;
            font-weight: 600;
            color: #6B5D54;
          }

          .day-num {
            font-size: 15px;
            font-weight: 700;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #1A1A1A;
            transition: all 0.2s ease;
          }

          &.active {
            .day-name {
              color: #C1440E;
              font-weight: 700;
            }

            .day-num {
              background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
              color: #FFFFFF;
              box-shadow: 0 4px 12px rgba(193, 68, 14, 0.3);
            }
          }

          &:hover:not(.active) {
            background-color: #FAF3E8;
          }
        }
      }
    }

    /* Slots Selector Box */
    .slots-selector-box {
      border: 1px solid #E5DCCF;
      border-radius: 20px;
      padding: 16px 20px;
      margin-bottom: 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;

      .slot-chip {
        padding: 8px 18px;
        border-radius: 12px;
        border: 1px solid #E5DCCF;
        font-size: 13.5px;
        font-weight: 600;
        color: #6B5D54;
        background-color: #FAF3E8;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          border-color: #C1440E;
          color: #C1440E;
        }

        &.active {
          background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
          color: #FFFFFF;
          border-color: #C1440E;
          box-shadow: 0 4px 12px rgba(193, 68, 14, 0.25);
        }
      }
    }

    /* Alert Banner */
    .cancellation-alert-box {
      background-color: #FFF6EE;
      border: 1px solid #E9895F;
      border-radius: 14px;
      padding: 14px 20px;
      font-size: 13.5px;
      line-height: 1.5;
      color: #6B5D54;
      margin-bottom: 32px;
    }

    /* Form Inputs Grid */
    .form-inputs-group {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-bottom: 32px;

      .custom-input {
        width: 100%;

        .MuiOutlinedInput-root {
          border-radius: 12px;
          background-color: #FAFAFD;

          fieldset {
            border-color: #EBE7F3;
          }

          &:hover fieldset {
            border-color: #C1440E;
          }

          &.Mui-focused fieldset {
            border-color: #C1440E;
            border-width: 1.5px;
          }

          .MuiSelect-icon {
            color: #9487AF;
          }

          input,
          .MuiSelect-select {
            padding: 13px 18px;
            font-size: 14.5px;
            font-weight: 500;
            color: #1A1A1A;

            &::placeholder {
              color: #B6ACC8;
              opacity: 1;
            }
          }
        }
      }
    }

    /* Photo Upload Area */
    .photo-upload-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 36px;

      .user-avatar-preview {
        width: 52px;
        height: 52px;
        border-radius: 12px;
        object-fit: cover;
        border: 1px solid #E5DCCF;
      }

      .upload-square-btn {
        width: 52px;
        height: 52px;
        border-radius: 12px;
        border: 2px dashed #E5DCCF;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #6B5D54;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          border-color: #C1440E;
          color: #C1440E;
          background-color: #FAF3E8;
        }
      }

      .upload-label {
        font-size: 14px;
        font-weight: 600;
        color: #6B5D54;
      }

      .remove-photo-btn {
        margin-left: 8px;
        background-color: #FFF0ED;
        border: 1px solid #FFC4B8;
        color: #D9381E;
        border-radius: 10px;
        padding: 6px 14px;
        font-size: 13px;
        font-weight: 600;
        text-transform: none;
        display: flex;
        align-items: center;
        gap: 6px;

        &:hover {
          background-color: #FDE2DC;
          border-color: #D9381E;
        }
      }
    }

    /* Bottom Action Row */
    .action-btn-row {
      display: flex;
      justify-content: center;

      .continue-pay-btn {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 12px 56px;
        border-radius: 14px;
        font-size: 16px;
        font-weight: 700;
        text-transform: none;
        box-shadow: 0 6px 20px rgba(193, 68, 14, 0.25);
        transition: all 0.25s ease;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          box-shadow: 0 8px 24px rgba(193, 68, 14, 0.35);
          transform: translateY(-2px);
        }
      }
    }

    /* STEP 2: Checkout & Payment Summary View */
    .step2-datetime-banner {
      background-color: #FFF6EE;
      border: 1px solid #E5DCCF;
      border-radius: 16px;
      padding: 14px 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 15px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 32px;

      .time-slot {
        color: #C1440E;
      }

      .banner-divider {
        width: 1px;
        height: 20px;
        background-color: #E5DCCF;
      }
    }

    /* Left Details Card */
    .step2-user-details-card {
      background-color: #FFFFFF;
      border: 1px solid #E5DCCF;
      border-radius: 24px;
      padding: 32px 28px;
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;

      .user-avatar-large {
        width: 110px;
        height: 110px;
        border-radius: 20px;
        object-fit: cover;
        border: 2px solid #FAF3E8;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
        margin-bottom: 14px;
      }

      .user-name-title {
        font-size: 22px;
        font-weight: 700;
        color: #1A1A1A;
        margin-bottom: 24px;
        text-align: center;
      }

      .user-kv-list {
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: 100%;

        .kv-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 14.5px;

          .lbl {
            color: #1A1A1A;
            font-weight: 600;
          }

          .val {
            color: #6B5D54;
            font-weight: 500;
          }
        }
      }
    }

    /* Right Checkout & Coupon Card */
    .step2-checkout-card {
      background-color: #FFFFFF;
      border: 1px solid #E5DCCF;
      border-radius: 24px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;

      .apply-coupons-pill {
        background: linear-gradient(135deg, #F6D8A2 0%, #E8BD77 100%);
        border-radius: 14px;
        padding: 14px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 16px;
        font-weight: 700;
        color: #1A1A1A;
        box-shadow: 0 4px 12px rgba(232, 189, 119, 0.2);

        .percent-badge {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #8A2E0A;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 800;
        }
      }

      .coupon-ticket-box {
        background: #FFF9F2;
        border: 1.5px dashed #E5DCCF;
        border-radius: 16px;
        padding: 16px;
        position: relative;

        .ticket-title {
          font-size: 15px;
          font-weight: 700;
          color: #1A1A1A;
        }

        .ticket-subtitle {
          font-size: 13.5px;
          font-weight: 600;
          color: #1A1A1A;
          margin-bottom: 2px;
        }

        .ticket-specialties {
          font-size: 12px;
          color: #6B5D54;
          margin-bottom: 6px;
        }

        .ticket-desc {
          font-size: 12px;
          color: #6B5D54;
          line-height: 1.35;
        }

        .ticket-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 10px;

          .code-chip {
            font-size: 11px;
            font-weight: 700;
            color: #C1440E;
            background: #FFFFFF;
            border: 1px solid #E5DCCF;
            padding: 2px 8px;
            border-radius: 6px;
          }

          .tnc-link {
            font-size: 11px;
            color: #6B5D54;
            font-weight: 600;
          }
        }
      }

      .savings-summary-line {
        text-align: center;
        font-size: 14.5px;
        font-weight: 700;
        color: #C1440E;
      }

      /* VIP Membership Banner */
      .vip-membership-banner {
        background: linear-gradient(135deg, #F8CB6C 0%, #DAA230 100%);
        border-radius: 18px;
        padding: 20px;
        color: #1A1A1A;
        display: flex;
        flex-direction: column;
        gap: 8px;

        .vip-title {
          font-size: 15px;
          font-weight: 700;
          line-height: 1.3;
        }

        .vip-sub {
          font-size: 13px;
          font-weight: 500;
        }

        .subscribe-btn {
          align-self: center;
          background: linear-gradient(180deg, #8A641A 0%, #5E420C 100%);
          color: #FFFFFF;
          padding: 6px 36px;
          border-radius: 10px;
          font-size: 13.5px;
          font-weight: 700;
          text-transform: none;
          margin-top: 6px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);

          &:hover {
            background: linear-gradient(180deg, #6E4F14 0%, #463108 100%);
          }
        }
      }

      /* Payment Breakdown Box */
      .payment-breakdown-box {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-top: 12px;
        border-top: 1px solid #E5DCCF;

        .breakdown-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 14.5px;

          .lbl {
            color: #1A1A1A;
            font-weight: 500;
          }

          .val {
            color: #1A1A1A;
            font-weight: 600;
          }

          &.net-payable {
            font-size: 16px;
            font-weight: 700;
            padding-top: 4px;

            .lbl,
            .val {
              font-weight: 700;
            }
          }
        }

        .coupon-applied-lbl {
          font-size: 12.5px;
          font-weight: 600;
          color: #10B981;
        }

        .wallet-deduct-note {
          font-size: 12.5px;
          font-weight: 600;
          color: #D9381E;
          margin-top: 2px;
        }
      }
    }

    /* Bottom Wallet & Confirm Button Area */
    .step2-bottom-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      margin-top: 36px;

      .wallet-balance-txt {
        font-size: 16px;
        font-weight: 700;
        color: #10B981;
      }

      .confirm-payment-btn {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 12px 64px;
        border-radius: 14px;
        font-size: 16px;
        font-weight: 700;
        text-transform: none;
        box-shadow: 0 6px 20px rgba(193, 68, 14, 0.25);
        transition: all 0.25s ease;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          box-shadow: 0 8px 24px rgba(193, 68, 14, 0.35);
          transform: translateY(-2px);
        }
      }
    }
  }
`;
