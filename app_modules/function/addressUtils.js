let { isAddress } = require('web3').utils;

// ====== Address Checksum =========================
let isValidAddress = function (address){
	return new Promise((resolve, reject)=>{
		if( address && 
			isAddress(address, true)){
			resolve();
		} else {
			reject( new Error("Address is not Verified") );
		}
	});
}

module.exports = {
	isValidAddress : isValidAddress
};
