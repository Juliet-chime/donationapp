import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    headerContainer:{
  paddingHorizontal:24,
  paddingTop:20
    },
     headerWrapper:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'
    },
    helloText:{
        fontSize:16,
        color:'#636776',
        fontWeight:400,
        marginBottom:5
    },
    imageStyle:{
        width:50,
        height:50
    },
    searchContainer:{
        marginVertical:20
    },
    highlightedImage:{
        width:'100%',
        height:160,
        borderRadius:20
    },
      categoryHeader: {
   marginVertical:20
  },
  categoryItem: {
    marginRight: 10,
  },
  donationItemsContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  singleDonationItem: {
    maxWidth: '49%',
    marginBottom: 23,
  },
})