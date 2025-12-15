pragma solidity ^0.8.20;

import "./interfaces/IPermit2.sol";

contract M2MPayment {
    IPermit2 public immutable permit2;

    constructor(address _permit2) {
        permit2 = IPermit2(_permit2);
    }

    event InvoicePaid(
        string invoiceId,
        address from,
        address to,
        address token,
        uint256 amount
    );

    function payInvoiceWithPermit(
        string calldata invoiceId,
        address to,
        address token,
        uint256 amount,
        IPermit2.PermitTransferFrom calldata permit,
        bytes calldata signature
    ) external {
        IPermit2.SignatureTransferDetails memory details =
            IPermit2.SignatureTransferDetails({
                to: to,
                requestedAmount: amount
            });

        permit2.permitTransferFrom(
            permit,
            details,
            msg.sender,
            signature
        );

        emit InvoicePaid(invoiceId, msg.sender, to, token, amount);
    }
}
